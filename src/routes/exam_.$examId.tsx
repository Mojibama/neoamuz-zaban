import { t } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { QuizRunner } from "@/components/quiz-runner";
import { buildExam, examLessons, isOpen } from "@/data/course";
import { useHydrated, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/exam_/$examId")({ component: ExamPage });

function ExamPage() {
  const { examId } = Route.useParams();
  const [level = "A1", kind = "mid"] = examId.split("-");
  useHydrated();
  const save = useProgress((s) => s.saveScore);
  const [questions] = useState(() => buildExam(level, kind));

  if (!isOpen(level)) return <Link to="/lessons">← {t("Lessons")}</Link>;

  return (
    <div>
      <Link to="/lessons" className="text-sm font-semibold text-accent">← {t("Lessons")}</Link>
      <h1 className="mt-2 text-3xl">
        {level} {kind === "mid" ? t("midterm exam") : t("final exam")}
      </h1>
      <p className="mt-2 text-sm text-muted">{t("Covers: {list}", { list: examLessons(level, kind).map((l) => l.title).join(", ") })}</p>
      <QuizRunner questions={questions} onDone={(percent) => save(examId, percent)} />
    </div>
  );
}

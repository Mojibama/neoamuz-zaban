import { t } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Check, Lock } from "lucide-react";
import { useState } from "react";
import { course, isOpen, LEVELS, lessonsOf, PASS } from "@/data/course";
import { cn } from "@/lib/cn";
import { useHydrated, useLearner } from "@/lib/progress";

export const Route = createFileRoute("/lessons")({ component: LessonsPage });

function LessonsPage() {
  useHydrated();
  const scores = useLearner((s) => s.quizScores);
  const lastLesson = useLearner((s) => s.lastLesson);
  const [level, setLevel] = useState(() => {
    const last = course.find((l) => l.id === lastLesson)?.level ?? "A1";
    return isOpen(last) ? last : "A1";
  });
  const list = lessonsOf(level);

  const exam = (kind: "mid" | "final", label: string) => {
    const id = `${level}-${kind}`;
    return (
      <li key={id}>
        <Link
          to="/exam/$examId"
          params={{ examId: id }}
          className="flex items-center justify-between rounded-xl bg-[#5b32bd] px-5 py-4 text-lg font-semibold text-white shadow-lg shadow-[#5b32bd]/30"
        >
          <span>
            {level} {t(label)}
          </span>
          <span>{scores[id] !== undefined ? `${scores[id]}%` : "→"}</span>
        </Link>
      </li>
    );
  };

  return (
    <div>
      <div className="flex justify-between gap-1">
        {LEVELS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setLevel(item)}
            aria-pressed={level === item}
            disabled={!isOpen(item)}
            className={cn(
              "size-12 rounded-full border-2 text-sm font-bold",
              level === item ? "border-accent bg-accent text-white shadow-md" : "border-line bg-card text-ink",
              !isOpen(item) && "bg-line text-muted",
            )}
          >
            {isOpen(item) ? item : <Lock className="mx-auto size-4" aria-label={`${item} locked`} />}
          </button>
        ))}
      </div>
      <ol className="mt-6 grid gap-3">
        {list.flatMap((lesson, i) => [
          <li key={lesson.id}>
            <Link
              to="/lessons/$lessonId"
              params={{ lessonId: lesson.id }}
              className="flex items-center gap-3 rounded-xl border border-line bg-card p-4 shadow-card"
            >
              <span
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-full font-bold",
                  (scores[lesson.id] ?? 0) >= PASS ? "bg-ok text-white" : "bg-accent-soft text-accent",
                )}
              >
                {(scores[lesson.id] ?? 0) >= PASS ? <Check className="size-5" /> : i + 1}
              </span>
              <span>
                <span className="block font-display text-xl">{lesson.title}</span>
                <span className="block text-sm text-muted">{lesson.summary}</span>
              </span>
            </Link>
          </li>,
          i === Math.ceil(list.length / 2) - 1 ? exam("mid", "midterm exam") : null,
        ])}
        {exam("final", "final exam")}
      </ol>
      <p className="mt-8 text-xs leading-5 text-muted">
        Verb tables and phrases adapted from Learn French for Beginners by Avtar Singh, CC BY-SA 4.0. Word list: Mon Vocab
        (Lexique, Wiktionary, Tatoeba, FLELex), CC BY-NC-SA 4.0.
      </p>
    </div>
  );
}

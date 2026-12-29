import { t } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ChevronRight, ListChecks, MessagesSquare, PenLine } from "lucide-react";
import { useEffect } from "react";
import { course, isOpen, partsOf } from "@/data/course";
import { useHydrated, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/lessons_/$lessonId")({ component: LessonPage });

const CARDS = [
  { part: "reading", title: "Reading", text: "Story, new words and five verbs", icon: BookOpen },
  { part: "grammar", title: "Grammar", text: "Rules and examples", icon: PenLine },
  { part: "conversation", title: "Conversation", text: "Listen to a dialogue", icon: MessagesSquare },
  { part: "quiz", title: "Quiz", text: "Check what you learned", icon: ListChecks },
] as const;

function LessonPage() {
  const { lessonId } = Route.useParams();
  const lesson = course.find((l) => l.id === lessonId && isOpen(l.level));
  const hydrated = useHydrated();
  const open = useProgress((s) => s.openLesson);
  useEffect(() => {
    if (hydrated && lesson) open(lesson.id);
  }, [hydrated, lesson, open]);
  if (!lesson) return <Link to="/lessons">← {t("Lessons")}</Link>;

  return (
    <div>
      <Link to="/lessons" className="text-sm font-semibold text-accent">← {t("Lessons")}</Link>
      <p className="mt-3 text-sm font-medium text-accent">{lesson.level}</p>
      <h1 className="text-3xl">{lesson.title}</h1>
      <p className="mt-2 text-muted">{lesson.summary}</p>
      <ul className="mt-5 grid gap-3">
        {CARDS.filter((c) => partsOf(lesson).includes(c.part)).map(({ part, title, text, icon: Icon }) => (
          <li key={part}>
            <Link
              to="/lessons/$lessonId/$part"
              params={{ lessonId: lesson.id, part }}
              className="flex items-center gap-4 rounded-xl bg-card p-5 shadow-card active:scale-[0.99]"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-accent-soft text-accent">
                <Icon className="size-5" />
              </span>
              <span className="flex-1">
                <span className="block font-display text-xl">{t(title)}</span>
                <span className="block text-sm text-muted">{t(text)}</span>
              </span>
              <ChevronRight className="size-5 text-muted" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

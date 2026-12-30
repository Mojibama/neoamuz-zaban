import { usePath } from "@/lib/learning";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ChevronRight, History, Layers, Quote } from "lucide-react";
import { t } from "@/lib/i18n";
import { useHydrated, useLearner } from "@/lib/progress";

export const Route = createFileRoute("/practice")({ component: PracticePage });

function PracticePage() {
  const hydrated = useHydrated();
  const cards = useLearner((s) => s.leitnerCards);
  const { legacy } = usePath();
  const items = [
    { to: "/lessons", label: t("Lessons"), hint: t("Grammar, dialogues, quizzes and exams"), icon: BookOpen, tone: "bg-accent-soft text-accent" },
    { to: "/leitner", label: t("Leitner"), hint: t("{n} cards in your boxes", { n: hydrated ? cards.length : 0 }), icon: Layers, tone: "bg-ai-soft text-ai-strong" },
    { to: "/phrases", label: t("Phrases"), hint: t("Everyday expressions by topic"), icon: Quote, tone: "bg-target-soft text-target-strong" },
    { to: "/classic", label: t("Previous A1 course"), hint: t("The earlier roadmap, with your progress"), icon: History, tone: "bg-paper-deep text-muted" },
  ] as const;

  return (
    <div>
      <h1 className="text-3xl">{t("Practice")}</h1>
      <div className="mt-4 grid gap-3">
        {items.filter((item) => legacy || item.to === "/leitner").map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.to} to={item.to} className="flex items-center gap-3 rounded-lg border border-line bg-card p-4 shadow-card hover:bg-paper">
              <span className={`flex size-12 shrink-0 items-center justify-center rounded-md ${item.tone}`}>
                <Icon className="size-6" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-lg font-semibold">{item.label}</span>
                <span className="block text-sm text-muted">{item.hint}</span>
              </span>
              <ChevronRight className="size-5 shrink-0 text-muted rtl:rotate-180" aria-hidden="true" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

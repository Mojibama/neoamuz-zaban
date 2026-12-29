import { usePath } from "@/lib/learning";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ChevronRight, Layers, Quote } from "lucide-react";
import { t } from "@/lib/i18n";
import { useHydrated, useLearner } from "@/lib/progress";

export const Route = createFileRoute("/practice")({ component: PracticePage });

function PracticePage() {
  const hydrated = useHydrated();
  const cards = useLearner((s) => s.leitnerCards);
  const { legacy } = usePath();
  const items = [
    { to: "/lessons", label: t("Lessons"), hint: t("Grammar, dialogues, quizzes and exams"), icon: BookOpen, colors: "from-[#2a62ee] to-[#2447c2]" },
    { to: "/leitner", label: t("Leitner"), hint: t("{n} cards in your boxes", { n: hydrated ? cards.length : 0 }), icon: Layers, colors: "from-[#7c52dd] to-[#5b32bd]" },
    { to: "/phrases", label: t("Phrases"), hint: t("Everyday expressions by topic"), icon: Quote, colors: "from-[#0b7f96] to-[#08637a]" },
  ] as const;

  return (
    <div>
      <h1 className="text-3xl">{t("Practice")}</h1>
      <div className="stagger mt-5 grid gap-4">
        {items.filter((item) => legacy || item.to === "/leitner").map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className={`relative flex items-center gap-4 overflow-hidden rounded-3xl border-b-[6px] border-black/20 bg-gradient-to-br p-5 text-white shadow-lg transition-transform active:translate-y-1 active:border-b-2 ${item.colors}`}
            >
              <span aria-hidden="true" className="float absolute -right-6 -top-8 size-28 rounded-full bg-white/15" />
              <span className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-white/20">
                <Icon className="size-8" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-2xl">{item.label}</span>
                <span className="block text-sm opacity-90">{item.hint}</span>
              </span>
              <ChevronRight className="size-6 shrink-0 opacity-80" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}

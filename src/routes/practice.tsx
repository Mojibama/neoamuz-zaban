import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { BookOpen, ChevronRight, Layers, Quote, Search, Sparkles } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { t } from "@/lib/i18n";
import { useHydrated, useLearner } from "@/lib/progress";

export const Route = createFileRoute("/practice")({ component: PracticePage });

function DictionaryLookup() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const word = query.trim();
    if (word) void navigate({ to: "/dictionary/$word", params: { word } });
  };
  return (
    <section className="rounded-2xl border border-line bg-card p-4 shadow-card sm:p-5">
      <div className="flex items-center gap-2">
        <span className="flex size-10 items-center justify-center rounded-xl bg-[#e7f0ff] text-[#3569bd]"><Search className="size-5" /></span>
        <div><h2 className="font-bold">French–English Dictionary</h2><p className="text-xs text-muted">Look up a French word online.</p></div>
      </div>
      <form onSubmit={submit} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Enter a French word, e.g. maison" aria-label="French word" autoComplete="off" className="h-12 min-w-0 flex-1 rounded-xl border border-line bg-paper px-4 text-base text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20" />
        <Button type="submit" disabled={!query.trim()} className="h-12 sm:px-6"><Search className="size-4" /> Search</Button>
      </form>
      <p className="mt-2 text-xs text-muted">Results include English definitions, pronunciation, examples and word forms when available.</p>
    </section>
  );
}

function PracticePage() {
  const hydrated = useHydrated();
  const cards = useLearner((s) => s.leitnerCards);
  const items = [
    {
      to: "/lessons",
      label: t("Lessons"),
      hint: t("Grammar, dialogues, quizzes and exams"),
      icon: BookOpen,
      tone: "bg-[#e7f0ff] text-[#3569bd]",
      number: "01",
    },
    {
      to: "/leitner",
      label: t("Leitner"),
      hint: t("{n} cards in your boxes", { n: hydrated ? cards.length : 0 }),
      icon: Layers,
      tone: "bg-[#f0eaff] text-[#7656bd]",
      number: "02",
    },
    {
      to: "/phrases",
      label: t("Phrases"),
      hint: t("Everyday expressions by topic"),
      icon: Quote,
      tone: "bg-[#e5f7f2] text-[#27836d]",
      number: "03",
    },
  ] as const;

  return (
    <div className="grid gap-5">
      <section className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-[#66a6f8] via-[#568feF] to-[#416fd0] p-5 text-white shadow-lg sm:p-6">
        <span aria-hidden="true" className="absolute -end-8 -top-12 -z-10 size-44 rounded-full border-[18px] border-white/10" />
        <span aria-hidden="true" className="absolute -bottom-16 start-1/3 -z-10 size-48 rounded-full bg-white/10" />
        <div className="flex items-center gap-2 text-sm font-semibold text-white/85">
          <Sparkles className="size-4" aria-hidden="true" />
          {t("Keep building your skills")}
        </div>
        <h1 className="mt-2 text-3xl font-bold tracking-tight">{t("Practice")}</h1>
        <p className="mt-2 max-w-md text-sm leading-6 text-white/90">{t("Choose a way to review and strengthen what you have learned.")}</p>
        <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-semibold text-white ring-1 ring-white/20">
          <span className="size-2 rounded-full bg-white" />
          {t("Practice in one place")}
        </div>
      </section>

      <DictionaryLookup />

      <section aria-label={t("Practice")}>
        <div className="mb-3 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold tracking-[0.16em] text-accent uppercase">{t("Practice in one place")}</p>
            <h2 className="mt-1 text-xl font-bold">{t("Keep building your skills")}</h2>
          </div>
          <span className="text-xs font-semibold text-muted">{items.length} {t("Topics")}</span>
        </div>

        <ol className="relative grid gap-3 before:absolute before:start-[2.05rem] before:top-8 before:bottom-8 before:w-0.5 before:bg-line">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.to} className="relative">
                <Link
                  to={item.to}
                  className="group flex min-h-24 items-center gap-3 rounded-2xl border border-line bg-card p-3 shadow-card transition-all hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:gap-4 sm:p-4"
                >
                  <span className="relative z-10 flex size-14 shrink-0 items-center justify-center rounded-2xl border-4 border-card bg-paper text-xs font-extrabold text-muted shadow-sm">
                    {item.number}
                  </span>
                  <span className={`flex size-12 shrink-0 items-center justify-center rounded-xl ${item.tone}`}>
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1 py-1">
                    <span className="block text-base font-bold">{item.label}</span>
                    <span className="mt-1 block text-sm leading-5 text-muted">{item.hint}</span>
                  </span>
                  <ChevronRight className="size-5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ol>
      </section>
    </div>
  );
}

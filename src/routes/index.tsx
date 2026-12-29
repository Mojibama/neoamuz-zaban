import { Unavailable } from "@/components/engine/unavailable";
import type { LearningPath } from "@/core/content";
import { nextLesson, usePath } from "@/lib/learning";
import { t } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Mic, RotateCcw, Search, Volume2 } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { course, isOpen, PASS } from "@/data/course";
import { pronunciationKey } from "@/data/verbs";
import { searchWords } from "@/data/words";
import { useHydrated, useLearner } from "@/lib/progress";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const hydrated = useHydrated();
  const { id, path, source, target: learning, legacy } = usePath();
  return (
    <div>
      <Link to="/setup" className="mb-4 flex items-center justify-between gap-3 rounded-full bg-card px-5 py-3 text-sm font-semibold shadow-card">
        <span>{source.englishName} → {learning.englishName}</span>
        <span className="text-accent">{t("Change")}</span>
      </Link>
      {!hydrated ? null : legacy ? <LegacyHome key={id} /> : path ? <EngineHome path={path} /> : <Unavailable />}
    </div>
  );
}

function EngineHome({ path }: { path: LearningPath }) {
  const progress = useLearner((p) => p);
  const next = nextLesson(path.id, progress);
  return (
    <div className="stagger grid gap-3">
      <p className="rounded-2xl bg-gradient-to-br from-[#2a62ee] to-[#6b3fd4] p-4 text-center text-white">
        {t("Day streak")}: <span className="font-display text-3xl">{progress.streak}</span>
      </p>
      {next ? (
        <Button asChild size="lg" className="h-auto py-3">
          <Link to="/learn/$pathId/$lessonId" params={{ pathId: path.id, lessonId: next.id }}>{t("Next lesson")}: {next.title}</Link>
        </Button>
      ) : null}
      <Button asChild variant="secondary" size="lg">
        <Link to="/speak"><Mic className="size-4" />{t("Speak a sentence")}</Link>
      </Button>
    </div>
  );
}

function LegacyHome() {
  const hydrated = useHydrated();
  const streak = useLearner((s) => s.streak);
  const scores = useLearner((s) => s.quizScores);
  const lastLesson = useLearner((s) => s.lastLesson);
  const known = useLearner((s) => s.knownPhrases);
  const wrong = useLearner((s) => s.wrong);
  const [query, setQuery] = useState("");
  const hits = useMemo(() => searchWords(query), [query]);

  const passed = (id: string) => (scores[id] ?? 0) >= PASS;
  const last = course.find((l) => l.id === lastLesson && isOpen(l.level));
  const unfinished = last && !passed(last.id);
  const target = unfinished ? last : course.find((l) => isOpen(l.level) && !passed(l.id));

  const stats = [
    [t("Day streak"), streak],
    [t("Lessons studied"), course.filter((l) => passed(l.id)).length],
    [t("Phrases learned"), Object.values(known).filter(Boolean).length],
  ] as const;

  return (
    <div className="stagger">
      <dl className="grid grid-cols-3 rounded-2xl bg-gradient-to-br from-[#2a62ee] to-[#6b3fd4] text-center text-white shadow-md">
        {stats.map(([label, value]) => (
          <div key={label} className="border-l border-white/20 px-2 py-4 first:border-l-0">
            <dt className="text-xs opacity-80">{label}</dt>
            <dd className="mt-1 font-display text-3xl">{hydrated ? value : "–"}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-5 grid gap-3">
        {target ? (
          <Button asChild size="lg" className="h-auto justify-between py-3">
            <Link to="/lessons/$lessonId" params={{ lessonId: target.id }}>
              <span className="text-left">
                {unfinished ? t("Continue the lesson") : t("Next lesson")}
                <span className="block text-sm font-normal opacity-80">
                  {target.level} · {target.title}
                </span>
              </span>
              <ArrowRight className="size-5" />
            </Link>
          </Button>
        ) : null}
        <div className="grid grid-cols-2 gap-3">
          <Button asChild variant="secondary" className="h-auto min-h-14 rounded-xl px-2 text-center">
            <Link to="/review">
              <RotateCcw className="size-4 shrink-0" />
              {t("Review mistakes")}{hydrated && wrong.length ? ` (${wrong.length})` : ""}
            </Link>
          </Button>
          <Button asChild variant="secondary" className="h-auto min-h-14 rounded-xl px-2 text-center">
            <Link to="/speak">
              <Mic className="size-4 shrink-0" />
              {t("Speak a sentence")}
            </Link>
          </Button>
        </div>
      </div>

      <section className="mt-5 rounded-xl bg-card p-5 shadow-card">
        <h2 className="flex items-center gap-2 text-lg text-accent">
          <Volume2 className="size-4" /> {t("How to read the pronunciation")}
        </h2>
        <ul className="mt-3 grid gap-2 text-sm text-muted">
          {pronunciationKey.map((row) => (
            <li key={row.mark} className="flex items-baseline gap-3">
              <span className="w-12 shrink-0 rounded-full bg-accent-soft py-0.5 text-center font-semibold text-accent">{row.mark}</span>
              <span>{row.soundsLike}</span>
            </li>
          ))}
        </ul>
      </section>

      <label className="mt-4 flex h-14 items-center gap-3 rounded-full border border-line bg-card px-5 shadow-md">
        <Search className="size-5 text-accent" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("Search words")}
          aria-label={t("Search words")}
          className="h-full w-full bg-transparent text-base outline-none placeholder:text-muted"
        />
      </label>
      <ul className="mt-3 grid gap-2">
        {hits.map((w) => (
          <li key={w.id}>
            <Link
              to="/word/$ref"
              params={{ ref: `v-${w.id}` }}
              className="flex items-baseline justify-between gap-3 rounded-lg border border-line bg-card px-4 py-3"
            >
              <span className="font-display text-xl">{w.target}</span>
              <span className="text-right text-sm text-muted">{w.base}</span>
            </Link>
          </li>
        ))}
      </ul>
      {query.trim() && hits.length === 0 ? <p className="mt-3 text-sm text-muted">{t("No words match.")}</p> : null}
    </div>
  );
}

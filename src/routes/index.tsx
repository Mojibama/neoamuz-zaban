import { Unavailable } from "@/components/engine/unavailable";
import type { LearningPath } from "@/core/content";
import { nextLesson, usePath } from "@/lib/learning";
import { t } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Mic, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { pronunciationKey } from "@/data/verbs";
import { searchWords } from "@/data/words";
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
      {!hydrated ? <LoadingState /> : course ? <><CourseHome course={course} /><WordSearch /></> : legacy ? <LegacyHome key={id} /> : path ? <EngineHome path={path} /> : <Unavailable />}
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
      <Button asChild variant="secondary" size="lg">
        <Link to="/speak"><Mic className="size-4" />{t("Speak a sentence")}</Link>
      </Button>
    </div>
  );
}

/** Only for a path with the original course but no unit-and-section course. */
function LegacyHome() {
  return (
    <div className="grid gap-3">
      <Button asChild size="lg"><Link to="/classic">{t("Previous A1 course")}</Link></Button>
      <WordSearch />
    </div>
  );
}

function WordSearch() {
  const [query, setQuery] = useState("");
  const hits = useMemo(() => searchWords(query), [query]);
  return (
    <section className="mt-4">
      <label className="flex h-12 items-center gap-3 rounded-md border border-line bg-card px-4">
        <Search className="size-5 text-accent" aria-hidden="true" />
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t("Search words")} aria-label={t("Search words")} className="h-full w-full bg-transparent text-base outline-none placeholder:text-muted" />
      </label>
      <ul className="mt-3 grid gap-2">
        {hits.map((w) => (
          <li key={w.id}>
            <Link to="/word/$ref" params={{ ref: `v-${w.id}` }} className="flex items-baseline justify-between gap-3 rounded-md border border-line bg-card px-4 py-3">
              <span className="font-semibold">{w.target}</span>
              <span className="text-end text-sm text-muted">{w.base}</span>
            </Link>
          </li>
        ))}
      </ul>
      {query.trim() && hits.length === 0 ? <p className="mt-3 text-sm text-muted">{t("No words match.")}</p> : null}
      <details className="mt-3 rounded-md border border-line bg-card p-3">
        <summary className="cursor-pointer text-sm font-semibold text-accent">{t("How to read the pronunciation")}</summary>
        <ul className="mt-3 grid gap-2 text-sm text-muted">
          {pronunciationKey.map((row) => (
            <li key={row.mark} className="flex items-baseline gap-3">
              <span className="w-12 shrink-0 rounded-full bg-accent-soft py-0.5 text-center font-semibold text-accent">{row.mark}</span>
              <span>{row.soundsLike}</span>
            </li>
          ))}
        </ul>
      </details>
    </section>
  );
}

import { Link } from "@tanstack/react-router";
import { Check, ClipboardCheck, Lock, PenLine } from "lucide-react";
import { Lang } from "@/components/engine/text";
import { Unavailable } from "@/components/engine/unavailable";
import { catalog, pathLessons, type LearningPath } from "@/core/content";
import { cn } from "@/lib/cn";
import { t } from "@/lib/i18n";
import { useHydrated, useProgress } from "@/lib/progress";

/** Built from whatever lessons the path has; nothing here names a lesson. */
export function EngineRoadmap({ path }: { path: LearningPath }) {
  const hydrated = useHydrated();
  const records = useProgress((s) => s.paths[path.id]?.lessons);
  const done = (id: string) => hydrated && Boolean(records?.[id]?.completed);
  const lessons = pathLessons(catalog, path.id, path.status === "demo");
  const next = lessons.find((l) => !done(l.id));
  if (!lessons.length) return <Unavailable />;

  const node = (id: string, title: string, Icon: typeof PenLine, locked: boolean, note: string) => (
    <li key={id}>
      <Link
        to="/learn/$pathId/$lessonId"
        params={{ pathId: path.id, lessonId: id }}
        aria-disabled={locked}
        onClick={(e: { preventDefault: () => void }) => locked && e.preventDefault()}
        className={cn("flex items-center gap-4 rounded-2xl bg-card p-4 shadow-card transition-transform active:scale-[0.98]", next?.id === id && "ring-2 ring-accent", locked && "opacity-60")}
      >
        <span className={cn("flex size-14 shrink-0 items-center justify-center rounded-full border-b-4 border-black/20 text-white", done(id) ? "bg-ok" : "bg-accent")}>
          {done(id) ? <Check className="size-6" /> : locked ? <Lock className="size-6" /> : <Icon className="size-6" />}
        </span>
        <span className="min-w-0 flex-1">
          <Lang code={path.source} className="text-lg font-semibold">{title}</Lang>
          {note ? <span className="block text-sm text-muted">{note}</span> : null}
        </span>
      </Link>
    </li>
  );

  return (
    <div>
      {path.units.map((unit) => {
        const own = lessons.filter((l) => unit.lessons.includes(l.id));
        if (!own.length) return null;
        return (
          <section key={unit.id} className="mt-6">
            <div className="rounded-3xl bg-gradient-to-br from-[#2450d8] to-[#5b32bd] p-4 text-white shadow-lg">
              <p className="text-xs font-semibold uppercase opacity-90">{unit.level}</p>
              <Lang code={path.source} className="text-2xl">{unit.title}</Lang>
              {unit.targetTitle ? <Lang code={path.target} className="text-sm opacity-90">{unit.targetTitle}</Lang> : null}
            </div>
            <ol className="mt-3 grid gap-3">
              {own.map((lesson) => {
                const missing = lesson.prerequisites.filter((id) => !done(id));
                const names = missing.map((id) => catalog.lessons.get(id)?.title ?? id).join(", ");
                return node(lesson.id, lesson.title, PenLine, path.enforcePrerequisites && missing.length > 0, names ? t("Best after: {lessons}", { lessons: names }) : "");
              })}
            </ol>
          </section>
        );
      })}
      {path.assessments.length ? (
        <ol className="mt-6 grid gap-3">
          {path.assessments.map((a) => node(a.id, a.title, ClipboardCheck, path.enforcePrerequisites && a.after.some((id) => !done(id)), a.level))}
        </ol>
      ) : null}
    </div>
  );
}

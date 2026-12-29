import { createFileRoute, Link } from "@tanstack/react-router";
import { catalog, isPathAvailable } from "@/core/content";
import { t } from "@/lib/i18n";

export const Route = createFileRoute("/studio")({ component: Studio });

/** For the author: what was loaded, what is wrong with it, and previews of every lesson. */
function Studio() {
  return (
    <div>
      <Link to="/setup" className="text-sm font-semibold text-accent">← {t("Back")}</Link>
      <h1 className="mt-2 text-3xl">{t("Content preview")}</h1>
      <p className="mt-2 text-sm text-muted">
        {t("{paths} paths, {concepts} concepts, {lessons} lessons, {issues} issues", {
          paths: catalog.paths.size, concepts: catalog.concepts.size, lessons: catalog.lessons.size, issues: catalog.issues.length,
        })}
      </p>
      {catalog.issues.length ? (
        <ul className="mt-3 grid gap-2">
          {catalog.issues.map((i, n) => (
            <li key={n} className={`rounded-xl p-3 text-sm ${i.severity === "error" ? "bg-danger-soft text-danger" : "bg-accent-soft"}`}>
              <span className="block break-all font-semibold">{i.file.replace(/^.*content\//, "")}</span>
              {i.message}
            </li>
          ))}
        </ul>
      ) : null}
      {[...catalog.paths.values()].map((path) => (
        <section key={path.id} className="mt-5 rounded-2xl bg-card p-4 shadow-card">
          <h2 className="text-xl">{path.id}</h2>
          <p className="text-sm text-muted">{path.status} · {path.contentSource} · {isPathAvailable(catalog, path.id) ? t("available") : t("not available")}</p>
          <ul className="mt-2 grid gap-2">
            {[...catalog.lessons.values()].filter((l) => l.path === path.id).map((lesson) => (
              <li key={lesson.id}>
                {catalog.broken.has(lesson.id) ? (
                  <span className="text-sm text-danger">{lesson.id}: {t("has errors")}</span>
                ) : (
                  <Link to="/learn/$pathId/$lessonId" params={{ pathId: path.id, lessonId: lesson.id }} className="text-sm font-semibold text-accent">
                    {lesson.title} ({lesson.status})
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { EngineRoadmap } from "@/components/engine/roadmap";
import { Unavailable } from "@/components/engine/unavailable";
import { catalog } from "@/core/content";
import { language } from "@/core/languages/registry";
import { t } from "@/lib/i18n";

export const Route = createFileRoute("/learn/$pathId")({ component: LearnRoute });

function LearnRoute() {
  const { pathId } = Route.useParams();
  const path = catalog.paths.get(pathId);
  if (!path || path.status === "coming-soon") return <Unavailable />;
  return (
    <div>
      <h1 className="text-3xl">{language(path.source).englishName} → {language(path.target).englishName}</h1>
      {path.status === "demo" ? <p className="mt-2 text-sm font-semibold text-danger">{t("Placeholder demonstration, not course content.")}</p> : null}
      <EngineRoadmap path={path} />
    </div>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { Play } from "lucide-react";
import { useEffect } from "react";
import { Topic } from "@/components/topic";
import { Button } from "@/components/ui/button";
import { config } from "@/config/language-pair";
import { units } from "@/data/course/path";
import { t } from "@/lib/i18n";

export const Route = createFileRoute("/unit_/$unit")({ component: UnitGrammar });

function UnitGrammar() {
  const number = Number(Route.useParams().unit);
  const unit = units[number - 1];
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [number]);
  if (!unit) return <Link to="/classic">← {t("Roadmap")}</Link>;

  return (
    <div>
      <Link to="/classic" className="text-sm font-semibold text-accent">← {t("Roadmap")}</Link>
      <p className="mt-3 text-sm font-medium text-accent">
        {t("Unit {n}", { n: number })} · {t("Grammar")}
      </p>
      <h1 lang={config.target.code} className="text-3xl">{unit.title}</h1>
      <p className="text-muted">{unit.base}</p>

      {unit.steps.map((topic) => (
        <Topic key={topic.id} topic={topic} />
      ))}

      <section className="mt-8">
        <h2 className="text-xl">{t("Watch on YouTube")}</h2>
        <div className="mt-3 grid gap-3">
          {unit.videos.map((query) => (
            <Button key={query} asChild variant="secondary" className="h-auto min-h-14 justify-start rounded-xl px-4 py-3 text-left">
              <a href={config.videoSearch + encodeURIComponent(query)} target="_blank" rel="noreferrer">
                <Play className="size-5 shrink-0" />
                {query}
              </a>
            </Button>
          ))}
        </div>
      </section>
    </div>
  );
}

import { config } from "@/config/language-pair";
import { t } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { verbById } from "@/data/verbs";
import { lessonOfVerb } from "@/data/course";
import { ListenButton } from "@/components/listen";
import { MasteryDots } from "@/components/mastery";
import { Button } from "@/components/ui/button";
import { useHydrated, useLearner } from "@/lib/progress";
import { speak } from "@/lib/speech";

export const Route = createFileRoute("/verbs_/$verbId")({ component: VerbPage });

function VerbPage() {
  const { verbId } = Route.useParams();
  const verb = verbById.get(verbId);
  const hydrated = useHydrated();
  const mastery = useLearner((state) => state.mastery);

  if (!verb) {
    return (
      <div>
        <h1 className="text-3xl">{t("That verb was not found.")}</h1>
        <Button asChild className="mt-4" variant="secondary">
          <Link to="/verbs">{t("Back to verbs")}</Link>
        </Button>
      </div>
    );
  }

  const lesson = lessonOfVerb(verb.id);

  return (
    <div>
      <button type="button" onClick={() => window.history.back()} className="inline-flex items-center gap-2 text-sm font-medium text-muted">
        <ArrowLeft className="size-4" aria-hidden="true" />
        {lesson ? lesson.title : t("Back")}
      </button>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-5xl text-ink">{verb.infinitive}</h1>
          <p className="mt-2 text-lg text-muted">
            {verb.meaning}
            {verb.pronunciation ? <span className="px-2 text-line">/</span> : null}
            <span>{verb.pronunciation}</span>
          </p>
        </div>
        <MasteryDots value={hydrated ? (mastery[verb.id] ?? 0) : 0} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <ListenButton text={verb.infinitive} label={t("Hear the infinitive")} />
      </div>

      <div className="mt-6 overflow-hidden rounded-xl border border-line bg-card">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">{t("Present tense of {verb}", { verb: verb.infinitive })}</caption>
          <thead className="border-b border-line text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">{t("Present")}</th>
              {verb.pronunciation ? <th className="px-4 py-3 font-medium">{t("Sounds like")}</th> : null}
              <th className="px-4 py-3 font-medium">{config.base.name}</th>
            </tr>
          </thead>
          <tbody>
            {verb.present.map((row) => (
              <tr key={row.person} className="border-b border-line last:border-b-0">
                <td className="px-4 py-3">
                  <button
                    type="button"
                    className="text-left font-medium hover:text-accent"
                    onClick={() => speak(row.target)}
                  >
                    {row.target}
                  </button>
                </td>
                {verb.pronunciation ? <td className="px-4 py-3 text-muted">{row.pronunciation}</td> : null}
                <td className="px-4 py-3 text-muted">{row.base}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <TenseCard label={t("Past · I")} row={verb.past} />
        <TenseCard label={t("Future · I")} row={verb.future} />
      </div>

      {verb.sentence.target ? (
      <figure className="mt-3 rounded-xl border border-line bg-card p-5">
        <figcaption className="text-xs font-medium text-accent">{t("A sentence to keep")}</figcaption>
        <blockquote className="mt-2 font-display text-2xl text-ink">{verb.sentence.target}</blockquote>
        <p className="mt-2 text-sm text-muted">{verb.sentence.pronunciation}</p>
        <p className="mt-1 text-sm">{verb.sentence.base}</p>
        <ListenButton className="mt-4" text={verb.sentence.target} label={t("Hear the sentence")} />
      </figure>
      ) : null}

      {verb.tips.length ? (
        <ul className="mt-4 grid gap-2 text-sm text-muted">
          {verb.tips.map((tip) => (
            <li key={tip} className="rounded-lg border border-line bg-accent-soft px-4 py-3 text-ink">
              {tip}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function TenseCard({
  label,
  row,
}: {
  label: string;
  row: { target: string; pronunciation: string; base: string };
}) {
  return (
    <div className="rounded-xl border border-line bg-card p-5">
      <p className="text-xs font-medium text-accent">{label}</p>
      <p className="mt-2 font-display text-2xl">{row.target}</p>
      <p className="mt-1 text-sm text-muted">{row.pronunciation}</p>
      <p className="mt-1 text-sm">{row.base}</p>
    </div>
  );
}

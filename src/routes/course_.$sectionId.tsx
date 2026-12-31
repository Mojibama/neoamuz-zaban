import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ClipboardCheck, Ear, Languages, MessagesSquare, Mic, PenLine } from "lucide-react";
import { useEffect } from "react";
import { useSection } from "@/components/course/use-course";
import { EmptyState, LoadingState } from "@/components/ui/states";
import { StateBadge } from "@/components/ui/state-badge";
import { activityName, activitiesOf, activityState, allSections } from "@/core/course/progress";
import { progressRepository } from "@/data/repositories/progress";
import { t } from "@/lib/i18n";
import { useHydrated } from "@/lib/progress";

export const Route = createFileRoute("/course_/$sectionId")({ component: SectionRoute });

const ICONS = { learn: BookOpen, compare: Languages, listen: Ear, speak: Mic, practice: PenLine, review: ClipboardCheck, reallife: MessagesSquare };

function SectionRoute() {
  const hydrated = useHydrated();
  const { sectionId } = Route.useParams();
  return hydrated ? <SectionPage key={sectionId} sectionId={sectionId} /> : <LoadingState />;
}

function SectionPage({ sectionId }: { sectionId: string }) {
  const { course, record, unit, section } = useSection(sectionId);
  useEffect(() => {
    window.scrollTo(0, 0);
    if (unit && section) progressRepository.openSection(unit, section);
  }, [unit, section]);
  if (!course || !unit || !section)
    return <EmptyState title={t("This section was not found.")}><Link to="/path" className="font-semibold text-accent">{t("Roadmap")}</Link></EmptyState>;
  const all = allSections(course);
  const next = all[all.indexOf(section) + 1];
  const curriculum = unit.curriculum;
  const hasPractice = activitiesOf(section).includes("practice");
  return (
    <div>
      <Link to="/path" search={{ unit: unit.id }} className="text-sm font-semibold text-accent">← {unit.title}</Link>
      <p className="mt-3 text-sm text-muted">{t("Unit {n}", { n: unit.number })} · {unit.title}</p>
      <h1 className="text-2xl">{section.title}</h1>
      <p className="mt-1 text-sm text-muted">{section.goals[0]}</p>

      <div className="mt-5 grid gap-4">
        <section className="rounded-xl border border-line bg-card p-4 shadow-card">
          <h2 className="text-lg font-bold">Grammar</h2>
          {curriculum ? (
            <>
              <h3 className="mt-3 text-sm font-semibold">Basic</h3>
              <ul className="mt-2 grid list-disc gap-2 ps-5 text-sm">{curriculum.grammar.basic.map((item) => <li key={item}>{item}</li>)}</ul>
              <h3 className="mt-4 text-sm font-semibold">Advanced</h3>
              <ul className="mt-2 grid list-disc gap-2 ps-5 text-sm">{curriculum.grammar.advanced.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="mt-4 border-t border-line pt-3">
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">Core verbs</p>
                <ul className="mt-2 grid gap-2 text-sm">{curriculum.coreVerbs.map((item) => <li key={item.verb}><strong>{item.verb}</strong> — {item.focus}</li>)}</ul>
                <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted">Supporting links</p>
                <ul className="mt-2 grid gap-2 text-sm">{curriculum.supportingLinks.map((item) => <li key={item.verb}><strong>{item.verb}</strong> ↔ {item.core} — {item.focus}</li>)}</ul>
              </div>
            </>
          ) : <p className="mt-2 text-sm text-muted">Grammar content for this unit is not available yet.</p>}
        </section>

        <section className="rounded-xl border border-line bg-card p-4 shadow-card">
          <h2 className="text-lg font-bold">Main Learning</h2>
          {curriculum ? (
            <ol className="mt-3 grid list-decimal gap-2 ps-5 text-sm">{curriculum.mainLearningSequence.map((step) => <li key={step}>{step}</li>)}</ol>
          ) : null}
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {activitiesOf(section).map((activity) => {
              const Icon = ICONS[activity];
              return (
                <li key={activity}>
                  <Link to="/course/$sectionId/$activity" params={{ sectionId: section.id, activity }} className="flex min-h-16 items-center gap-3 rounded-lg border border-line bg-card p-3 shadow-card hover:bg-paper">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent"><Icon className="size-5" aria-hidden="true" /></span>
                    <span className="min-w-0 flex-1 font-semibold">{t(activityName(section, activity))}</span>
                    <StateBadge state={activityState(record, section.id, activity)} />
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="rounded-xl border border-line bg-card p-4 shadow-card">
          <h2 className="text-lg font-bold">Practice with AI</h2>
          <p className="mt-2 text-sm leading-6">{curriculum?.aiPracticeScope ?? "Practice this lesson using its vocabulary, phrases and dialogue."}</p>
          {hasPractice ? (
            <Link to="/course/$sectionId/$activity" params={{ sectionId: section.id, activity: "practice" }} className="mt-3 inline-flex min-h-10 items-center rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white">Start practice</Link>
          ) : (
            <p className="mt-2 text-xs text-muted">Use the lesson activities below to practise this topic.</p>
          )}
        </section>

        <section className="rounded-xl border border-line bg-card p-4 shadow-card">
          <h2 className="text-lg font-bold">New Words</h2>
          {curriculum ? (
            <>
              <h3 className="mt-3 text-sm font-semibold">Basic</h3>
              <ul className="mt-2 grid grid-cols-2 gap-2 text-sm">{curriculum.newWords.basic.map((word) => <li key={word.fr} className="rounded-md bg-paper p-2"><strong lang="fr">{word.fr}</strong><span className="block text-muted">{word.en}</span></li>)}</ul>
              <h3 className="mt-4 text-sm font-semibold">Advanced</h3>
              <ul className="mt-2 grid grid-cols-2 gap-2 text-sm">{curriculum.newWords.advanced.map((word) => <li key={word.fr} className="rounded-md bg-paper p-2"><strong lang="fr">{word.fr}</strong><span className="block text-muted">{word.en}</span></li>)}</ul>
            </>
          ) : <p className="mt-2 text-sm text-muted">New words for this unit are not available yet.</p>}
        </section>
      </div>
      {next ? (
        <Link to="/course/$sectionId" params={{ sectionId: next.id }} className="mt-4 inline-flex min-h-9 items-center rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold shadow-sm hover:bg-paper">
          {t("Next Section")}
        </Link>
      ) : null}
    </div>
  );
}

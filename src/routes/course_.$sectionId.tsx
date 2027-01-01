import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ClipboardCheck, Ear, Languages, MessagesSquare, Mic, PenLine, GraduationCap, Library, Sparkles } from "lucide-react";
import { useEffect } from "react";
import { useSection } from "@/components/course/use-course";
import { EmptyState, LoadingState } from "@/components/ui/states";
import { StateBadge } from "@/components/ui/state-badge";
import { ACTIVITY_NAMES, activitiesOf, activityState, allSections } from "@/core/course/progress";
import { progressRepository } from "@/data/repositories/progress";
import { t } from "@/lib/i18n";
import { useHydrated } from "@/lib/progress";

export const Route = createFileRoute("/course_/$sectionId")({ component: SectionRoute });

const ICONS = { learn: BookOpen, compare: Languages, listen: Ear, speak: Mic, practice: PenLine, review: ClipboardCheck, reallife: MessagesSquare, integrated: Sparkles };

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

  if (unit.number > 5) {
    return (
      <div>
        <Link to="/path" search={{ unit: unit.id }} className="text-sm font-semibold text-accent">← {unit.title}</Link>
        <p className="mt-3 text-sm text-muted">{t("Unit {n}", { n: unit.number })} · {unit.title}</p>
        <h1 className="text-2xl">{section.title}</h1>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {activitiesOf(section).map((activity) => {
            const Icon = ICONS[activity];
            return (
              <li key={activity}>
                <Link to="/course/$sectionId/$activity" params={{ sectionId: section.id, activity }} className="flex min-h-16 items-center gap-3 rounded-lg border border-line bg-card p-3 shadow-card hover:bg-paper">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent"><Icon className="size-5" aria-hidden="true" /></span>
                  <span className="min-w-0 flex-1 font-semibold">{t(ACTIVITY_NAMES[activity])}</span>
                  <StateBadge state={activityState(record, section.id, activity)} />
                </Link>
              </li>
            );
          })}
        </ul>
        <Link to="/course/$sectionId/$activity" params={{ sectionId: section.id, activity: "integrated" }} className="mt-3 flex min-h-24 items-center gap-3 rounded-xl border border-accent/40 bg-card p-4 shadow-card transition-colors hover:border-accent hover:bg-paper">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent"><Sparkles className="size-6" aria-hidden="true" /></span>
        <span className="min-w-0 flex-1">
          <span className="block font-bold">Integrated Practice</span>
          <span className="mt-1 block text-sm leading-5 text-muted">Combine what you learned in guided practice, an independent challenge and a final assessment.</span>
        </span>
        <StateBadge state={activityState(record, section.id, "integrated")} />
      </Link>
      {next ? (
          <Link to="/course/$sectionId" params={{ sectionId: next.id }} className="mt-4 inline-flex min-h-9 items-center rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold shadow-sm hover:bg-paper">
            {t("Next Section")}
          </Link>
        ) : null}
      </div>
    );
  }

  return (
    <div>
      <Link to="/path" search={{ unit: unit.id }} className="text-sm font-semibold text-accent">← {unit.title}</Link>
      <p className="mt-3 text-sm text-muted">{t("Unit {n}", { n: unit.number })} · {unit.title}</p>
      <h1 className="text-2xl">{section.title}</h1>
      <p className="mt-1 text-sm text-muted">{section.goals[0]}</p>
      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {([
          { id: "grammar", title: "Grammar", description: "Understand the grammar used in this lesson.", Icon: GraduationCap },
          { id: "learn", title: "Main Learning", description: "Learn through listening, recognition and guided practice.", Icon: BookOpen },
          { id: "new-words", title: "New Words", description: "Explore the vocabulary in this lesson.", Icon: Library },
          { id: "practice-with-ai", title: "Practice with AI", description: "Use what you learned in a guided conversation.", Icon: Sparkles },
        ] as const).map(({ id, title, description, Icon }) => (
          <Link key={id} to="/course/$sectionId/$activity" params={{ sectionId: section.id, activity: id }} className="group flex min-h-28 items-center gap-3 rounded-xl border border-line bg-card p-4 shadow-card transition-colors hover:border-accent hover:bg-paper">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent"><Icon className="size-6" aria-hidden="true" /></span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold">{title}</span>
              <span className="mt-1 block text-sm leading-5 text-muted">{description}</span>
            </span>
            <span className="text-muted transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" aria-hidden="true">→</span>
          </Link>
        ))}
      </div>
      {next ? (
        <Link to="/course/$sectionId" params={{ sectionId: next.id }} className="mt-4 inline-flex min-h-9 items-center rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold shadow-sm hover:bg-paper">
          {t("Next Section")}
        </Link>
      ) : null}
    </div>
  );
}

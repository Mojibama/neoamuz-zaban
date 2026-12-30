import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ClipboardCheck, Languages, MessagesSquare, PenLine, BookMarked, MessageCircle } from "lucide-react";
import { useEffect } from "react";
import { useSection } from "@/components/course/use-course";
import { EmptyState, LoadingState } from "@/components/ui/states";
import { StateBadge } from "@/components/ui/state-badge";
import { ACTIVITY_NAMES, activitiesOf, activityState, allSections } from "@/core/course/progress";
import { progressRepository } from "@/data/repositories/progress";
import { t } from "@/lib/i18n";
import { useHydrated } from "@/lib/progress";

export const Route = createFileRoute("/course_/$sectionId")({ component: SectionRoute });

const ICONS = { learn: BookOpen, vocabulary: BookMarked, conversation: MessageCircle, practice: PenLine, review: ClipboardCheck, compare: Languages, listen: MessageCircle, speak: MessageCircle, reallife: MessagesSquare };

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
      {next ? (
        <Link to="/course/$sectionId" params={{ sectionId: next.id }} className="mt-4 inline-flex min-h-9 items-center rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold shadow-sm hover:bg-paper">
          {t("Next Section")}
        </Link>
      ) : null}
    </div>
  );
}

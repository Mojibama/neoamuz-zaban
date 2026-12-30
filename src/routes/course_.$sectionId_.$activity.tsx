import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { ActivityView } from "@/components/course/activities";
import { useSection } from "@/components/course/use-course";
import { EmptyState, LoadingState } from "@/components/ui/states";
import { ACTIVITY_NAMES, activitiesOf, activityState, type Activity } from "@/core/course/progress";
import { progressRepository } from "@/data/repositories/progress";
import { t } from "@/lib/i18n";
import { useHydrated } from "@/lib/progress";

export const Route = createFileRoute("/course_/$sectionId_/$activity")({ component: ActivityRoute });

function ActivityRoute() {
  const hydrated = useHydrated();
  const { sectionId, activity } = Route.useParams();
  return hydrated ? <ActivityPage key={`${sectionId}/${activity}`} sectionId={sectionId} activity={activity as Activity} /> : <LoadingState />;
}

function ActivityPage({ sectionId, activity }: { sectionId: string; activity: Activity }) {
  const { course, record, unit, section } = useSection(sectionId);
  const exists = Boolean(section && activitiesOf(section).includes(activity));
  useEffect(() => {
    window.scrollTo(0, 0);
    if (!unit || !section || !exists) return;
    progressRepository.openSection(unit, section);
    progressRepository.start(unit, section, activity);
  }, []);
  if (!course || !unit || !section || !exists)
    return <EmptyState title={t("This activity was not found.")}><Link to="/path" className="font-semibold text-accent">{t("Roadmap")}</Link></EmptyState>;
  const list = activitiesOf(section);
  const next = list[list.indexOf(activity) + 1];
  return (
    <div>
      <Link to="/course/$sectionId" params={{ sectionId }} className="text-sm font-semibold text-accent">← {section.title}</Link>
      <h1 className="mb-4 mt-2 text-2xl">{t(ACTIVITY_NAMES[activity])}</h1>
      <ActivityView course={course} unit={unit} section={section} activity={activity} done={activityState(record, sectionId, activity) === "completed"} />
      {next ? (
        <Link to="/course/$sectionId/$activity" params={{ sectionId, activity: next }} className="mt-4 block text-center text-sm font-semibold text-accent">
          {t("Next: {name}", { name: t(ACTIVITY_NAMES[next]) })} →
        </Link>
      ) : null}
    </div>
  );
}

import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { ActivityView } from "@/components/course/activities";
import { useSection } from "@/components/course/use-course";
import { EmptyState, LoadingState } from "@/components/ui/states";
import { activityName, activitiesOf, activityState, type Activity } from "@/core/course/progress";
import { progressRepository } from "@/data/repositories/progress";
import { sectionContext } from "@/core/course/context";
import { levels, usePath } from "@/lib/learning";
import { t } from "@/lib/i18n";
import { useHydrated, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/course_/$sectionId_/$activity")({ component: ActivityRoute });

function ActivityRoute() {
  const hydrated = useHydrated();
  const { sectionId, activity } = Route.useParams();
  return hydrated ? <ActivityPage key={`${sectionId}/${activity}`} sectionId={sectionId} activity={activity as Activity} /> : <LoadingState />;
}

function ActivityPage({ sectionId, activity }: { sectionId: string; activity: Activity }) {
  const navigate = useNavigate();
  const { course, record, unit, section } = useSection(sectionId);
  const { path } = usePath();
  const profile = useProgress((s) => s.profile);
  const aiContext = () => course && unit && section && path
    ? sectionContext(course, unit, section, record, levels(path, profile), activity)
    : null;
  const exists = Boolean(section && activitiesOf(section).includes(activity));
  useEffect(() => {
    window.scrollTo(0, 0);
    if (!unit || !section || !exists) return;
    progressRepository.openSection(unit, section);
    progressRepository.start(unit, section, activity);
  }, [unit, section, exists, activity]);
  if (!course || !unit || !section || !exists)
    return <EmptyState title={t("This activity was not found.")}><Link to="/path" className="font-semibold text-accent">{t("Roadmap")}</Link></EmptyState>;
  return (
    <div>
      <Link to="/course/$sectionId" params={{ sectionId }} className="text-sm font-semibold text-accent">← {section.title}</Link>
      <h1 className="mb-4 mt-2 text-2xl">{t(activityName(section, activity))}</h1>
      <ActivityView course={course} unit={unit} section={section} activity={activity} done={activityState(record, sectionId, activity) === "completed"} onBack={() => navigate({ to: "/course/$sectionId", params: { sectionId } })} context={() => aiContext() ?? {
        source: course.source, target: course.target,
        sourceLevel: profile.proficiency[course.source] ?? course.level,
        targetLevel: profile.proficiency[course.target] ?? course.level,
        level: course.level, lessonTitle: section.title,
      }} />

    </div>
  );
}

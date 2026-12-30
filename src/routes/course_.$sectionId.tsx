import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, ClipboardCheck, Languages, MessagesSquare, PenLine, BookMarked, MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { ActivityView } from "@/components/course/activities";
import { PracticeWithAI } from "@/components/practice-with-ai";
import { ActivityArtwork } from "@/components/course/activity-artwork";
import { VillageMap, villagePosition } from "@/components/course/village-map";
import { sectionContext } from "@/core/course/context";
import type { Activity } from "@/core/course/progress";
import { levels, usePath } from "@/lib/learning";
import { useHydrated, useProgress } from "@/lib/progress";
import { useSection } from "@/components/course/use-course";
import { EmptyState, LoadingState } from "@/components/ui/states";
import { StateBadge } from "@/components/ui/state-badge";
import { ACTIVITY_NAMES, activitiesOf, activityState, allSections } from "@/core/course/progress";
import { progressRepository } from "@/data/repositories/progress";
import { t } from "@/lib/i18n";


export const Route = createFileRoute("/course_/$sectionId")({ component: SectionRoute });

const ICONS = { learn: BookOpen, vocabulary: BookMarked, conversation: MessageCircle, practice: PenLine, review: ClipboardCheck, compare: Languages, listen: MessageCircle, speak: MessageCircle, reallife: MessagesSquare };

function SectionRoute() {
  const hydrated = useHydrated();
  const { sectionId } = Route.useParams();
  return hydrated ? <SectionPage key={sectionId} sectionId={sectionId} /> : <LoadingState />;
}

function SectionPage({ sectionId }: { sectionId: string }) {
  const { course, record, unit, section } = useSection(sectionId);
  const [activeActivity, setActiveActivity] = useState<Activity | null>(null);
  const [startAdvanced, setStartAdvanced] = useState(false);
  const [startBasic, setStartBasic] = useState(false);
  const { path } = usePath();
  const profile = useProgress((s) => s.profile);
  useEffect(() => {
    window.scrollTo(0, 0);
    if (unit && section) progressRepository.openSection(unit, section);
  }, [unit, section]);
  useEffect(() => {
    if (activeActivity && unit && section) {
      progressRepository.start(unit, section, activeActivity);
      window.scrollTo(0, 0);
    }
  }, [activeActivity, unit, section]);
  if (!course || !unit || !section)
    return <EmptyState title={t("This section was not found.")}><Link to="/path" className="font-semibold text-accent">{t("Roadmap")}</Link></EmptyState>;
  const all = allSections(course);
  const next = all[all.indexOf(section) + 1];
  const context = () => path
    ? sectionContext(course, unit, section, record, levels(path, profile), activeActivity ?? "learn")
    : {
        source: course.source,
        target: course.target,
        sourceLevel: profile.proficiency[course.source] ?? course.level,
        targetLevel: profile.proficiency[course.target] ?? course.level,
        level: course.level,
        lessonTitle: section.title,
      };
  if (activeActivity) {
    return (
      <div>
        <button type="button" onClick={() => { setActiveActivity(null); setStartAdvanced(false); setStartBasic(false); }} className="text-sm font-semibold text-accent">← {section.title}</button>
        <p className="mt-3 text-sm text-muted">{t("Unit {n}", { n: unit.number })} · {unit.title}</p>
        <h1 className="mb-4 mt-2 text-2xl">{t(ACTIVITY_NAMES[activeActivity])}</h1>
        <ActivityView
          course={course}
          unit={unit}
          section={section}
          activity={activeActivity}
          done={activityState(record, section.id, activeActivity) === "completed"}
          startAdvanced={startAdvanced}
          startBasic={startBasic}
          onBack={() => { setActiveActivity(null); setStartAdvanced(false); setStartBasic(false); }}
          context={context}
        />
      </div>
    );
  }
  return (
    <div>
      <Link to="/path" search={{ unit: unit.id }} className="text-sm font-semibold text-accent">← {unit.title}</Link>
      <p className="mt-3 text-sm text-muted">{t("Unit {n}", { n: unit.number })} · {unit.title}</p>
      <h1 className="text-2xl">{section.title}</h1>
      <VillageMap>
        {activitiesOf(section).map((activity) => {
          const Icon = ICONS[activity];
          const completed = activityState(record, section.id, activity) === "completed";
          const learningReady = section.id === "a1-u01-l01-s" && activity === "learn" && completed;
          return (
            <li key={activity} className={villagePosition(activity)}>
              {learningReady ? (
                <div className="relative isolate grid h-60 grid-rows-[auto_1fr_auto] gap-3 overflow-hidden rounded-2xl border border-[#d9e7c2] bg-[#fffdf5] p-4 shadow-[0_5px_0_#e5dfc9,0_10px_24px_rgba(87,104,64,0.10)]">
                  <ActivityArtwork activity={activity} className="pointer-events-none absolute inset-y-0 end-0 -z-10 h-full w-[72%] opacity-30" />
                  <button type="button" onClick={() => { setStartBasic(true); setStartAdvanced(false); setActiveActivity("learn"); }} className="relative flex w-full items-center gap-3 text-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent"><Icon className="size-5" aria-hidden="true" /></span>
                    <span className="min-w-0 flex-1 whitespace-nowrap text-start font-semibold">{t(ACTIVITY_NAMES[activity])}</span>
                    <StateBadge state="completed" />
                  </button>
                  <p className="text-sm leading-5 text-muted"><span className="font-semibold text-ink">{t("Well done!")}</span> {t("You have completed the essential part.")}</p>
                  <div className="grid grid-cols-2 items-stretch gap-2">
                    <button type="button" onClick={() => { setStartAdvanced(true); setStartBasic(false); setActiveActivity("learn"); }} className="min-h-11 h-full rounded-md bg-accent px-3 py-2 text-sm font-semibold text-white hover:opacity-90">{t("Explore Advanced")}</button>
                    <PracticeWithAI compact activity="grammar" only={["grammar"]} context={() => ({ ...context(), question: "I have completed the Basic French A1 lesson on greetings. Give me one short, activity-specific challenge at a time. Compare French with English, explain simply, and wait for my answer before feedback." })} />
                  </div>
                </div>
              ) : (
                <button type="button" onClick={() => { setStartAdvanced(false); setStartBasic(false); setActiveActivity(activity); }} className="relative isolate flex h-60 w-full flex-col items-start justify-between gap-4 overflow-hidden rounded-2xl border border-[#e6dec9] bg-[#fffdf5] p-4 text-start shadow-[0_5px_0_#e5dfc9,0_10px_24px_rgba(87,104,64,0.10)] transition-transform hover:-translate-y-0.5 hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
                  <ActivityArtwork activity={activity} className="pointer-events-none absolute inset-y-0 end-0 -z-10 h-full w-[72%] opacity-30" />
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent"><Icon className="size-5" aria-hidden="true" /></span>
                  <span className="min-w-0 font-semibold">{t(ACTIVITY_NAMES[activity])}</span>
                  <StateBadge state={activityState(record, section.id, activity)} />
                </button>
              )}
            </li>
          );
        })}
      </VillageMap>
      {next ? (
        <Link to="/course/$sectionId" params={{ sectionId: next.id }} className="mt-4 inline-flex min-h-9 items-center rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold shadow-sm hover:bg-paper">
          {t("Next Section")}
        </Link>
      ) : null}
    </div>
  );
}

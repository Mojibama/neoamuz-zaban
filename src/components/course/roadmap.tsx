import { Link } from "@tanstack/react-router";
import { BookOpen, Check, Play, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";
import { Hexagon, Pictogram, Scenery, unitColor } from "@/components/course/unit-art";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { StateBadge } from "@/components/ui/state-badge";
import { activitiesOf, activityState, allSections, findSection, sectionSummary } from "@/core/course/progress";
import type { Activity } from "@/core/course/progress";
import type { Course, Section, Unit } from "@/core/course/types";
import { t } from "@/lib/i18n";
import { useLearner, type CourseRecord } from "@/lib/progress";

const LATER = ["B1", "B2", "C1", "C2"];
const WIDTH = 360;
const STEP = 300;
const TOP = 112;
const COLUMNS = [104, 256, 132, 228];
const stop = (i: number) => ({ x: COLUMNS[i % COLUMNS.length]!, y: TOP + i * STEP });

function road(count: number) {
  if (!count) return "";
  let d = `M${stop(0).x} ${stop(0).y}`;
  for (let i = 1; i < count; i++) {
    const { x, y } = stop(i);
    const bend = i % 2 ? 270 : 90;
    d += ` Q${bend} ${y - STEP / 2} ${x} ${y}`;
  }
  return d;
}

function sectionActivity(record: CourseRecord, section: Section): Activity {
  const available = activitiesOf(section).filter((activity) => activity !== "integrated");
  return available.find((activity) => activityState(record, section.id, activity) === "in_progress")
    ?? available.find((activity) => activityState(record, section.id, activity) !== "completed")
    ?? "learn";
}

function LessonStop({ unit, section, record, active, index }: {
  unit: Unit; section: Section; record: CourseRecord; active: boolean; index: number;
}) {
  const { x, y } = stop(index);
  const sum = sectionSummary(record, section);
  const integrated = activityState(record, section.id, "integrated");
  const coreDone = sum.state === "completed";
  const [light, dark] = unitColor(unit.number);
  const nextActivity = sectionActivity(record, section);
  const nextLabel = coreDone
    ? integrated === "completed" ? "Review Lesson" : integrated === "in_progress" ? "Continue Integrated Practice" : "Start Integrated Practice"
    : activityState(record, section.id, nextActivity) === "in_progress" ? "Continue Learning" : "Start";
  const percent = sum.total ? Math.round((sum.done / sum.total) * 100) : 0;

  return (
    <li className="absolute w-48 -translate-x-1/2" style={{ left: `${(x / WIDTH) * 100}%`, top: y - 42 }}>
      <Link
        to="/course/$sectionId"
        params={{ sectionId: section.id }}
        aria-label={`${section.title}. ${sum.state === "completed" ? t("Completed") : sum.state === "in_progress" ? t("In progress") : t("Not started")}. ${t("Open lesson content")}`}
        className={`group flex flex-col items-center rounded-2xl p-2 text-center transition-transform active:scale-[0.98] ${active ? "ring-2 ring-white/90 bg-white/10" : "hover:bg-white/10"}`}
      >
        <span className="relative flex h-20 w-24 items-center justify-center">
          {active ? <span className="absolute inset-2 rounded-full bg-white motion-safe:animate-ping [animation-duration:2.4s] opacity-30" /> : null}
          <Hexagon unit={unit.number} />
          <Pictogram unit={unit.number} className="relative size-11 text-white" />
          {sum.state === "completed" ? <span className="absolute end-0 top-1 flex size-7 items-center justify-center rounded-full border-2 border-white bg-ok text-sm font-bold"><Check className="size-4"/></span> : null}
        </span>
        <span className="mt-1 text-sm leading-tight font-bold text-white [text-shadow:0_2px_4px_rgb(20_50_120/0.55)]">{section.title}</span>
        <span className="mt-1 rounded-full bg-white/90 px-2 py-0.5 text-[0.6875rem] font-semibold text-accent">
          {t("Lesson {n}", { n: section.number })}
        </span>
      </Link>

      {active ? (
        <Card className={`absolute mt-2 w-[min(19rem,calc(100vw-2.5rem))] border-white/80 p-3 text-start shadow-xl ${x < WIDTH / 2 ? "left-0" : "left-full -translate-x-full"}`}>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[0.6875rem] font-semibold uppercase tracking-wide text-muted">{t("Unit {n}", { n: unit.number })} · {unit.title}</p>
              <h3 className="mt-0.5 font-bold leading-snug">{section.title}</h3>
            </div>
            <StateBadge state={sum.state} />
          </div>
          <div className="mt-3 flex items-center gap-2">
            <Progress className="h-1.5 flex-1" value={sum.done} max={sum.total} label={section.title} />
            <span className="text-xs font-semibold tabular-nums text-muted">{percent}%</span>
          </div>
          <div className="mt-3 grid gap-2">
            {coreDone && integrated === "completed" ? (
              <Link to="/course/$sectionId" params={{ sectionId: section.id }} className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-accent/90">
                <BookOpen className="size-4" />{nextLabel}
              </Link>
            ) : coreDone ? (
              <Link to="/course/$sectionId/$activity" params={{ sectionId: section.id, activity: "integrated" }} className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-accent/90">
                <Sparkles className="size-4" />{nextLabel}
              </Link>
            ) : (
              <Link to="/course/$sectionId/$activity" params={{ sectionId: section.id, activity: nextActivity }} className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-3 py-2 text-sm font-bold text-white transition-colors hover:bg-accent/90">
                <Play className="size-4" />{nextLabel}
              </Link>
            )}
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className={coreDone ? "font-semibold text-ok" : "text-muted"}>
                {coreDone ? t("Integrated Practice unlocked") : t("{done} of {total} learning activities", { done: sum.done, total: sum.total })}
              </span>
              {coreDone && integrated === "completed" ? <span className="text-ok">{t("Practice completed")}</span> : null}
            </div>
          </div>
        </Card>
      ) : null}
    </li>
  );
}

function RoadMap({ course, record, unitId }: { course: Course; record: CourseRecord; unitId?: string }) {
  const sections = allSections(course);
  const firstIncomplete = sections.find((section) => sectionSummary(record, section).state !== "completed");
  const last = record.lastSection ? findSection(course, record.lastSection)?.section : null;
  const unitFallback = unitId ? course.units.find((unit) => unit.id === unitId)?.sections[0] : null;
  const current = firstIncomplete ?? last ?? unitFallback ?? sections[0];
  const currentIndex = current ? sections.findIndex((section) => section.id === current.id) : 0;
  const height = TOP + Math.max(0, sections.length - 1) * STEP + 210;
  const d = road(sections.length);
  const here = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (currentIndex > 0) here.current?.scrollIntoView({ block: "center" });
  }, [currentIndex]);

  return (
    <div className="relative -mx-4 -mt-6 -mb-[calc(8rem+env(safe-area-inset-bottom))] overflow-hidden bg-linear-to-b from-[#66a6f8] to-[#4f83ee] px-2 pt-5 pb-[calc(9rem+env(safe-area-inset-bottom))] text-white md:-mx-8 md:-my-10 md:pb-16">
      <Scenery width={WIDTH} height={720} />
      <div className="relative mx-auto max-w-[360px]">
        <h1 className="px-2 text-2xl text-white drop-shadow">{t("{level} roadmap", { level: course.level })}</h1>
        <p className="mt-1 px-2 text-sm text-white/85">{t("Follow your lessons along the learning path.")}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5 px-2 text-xs font-semibold" aria-label={t("Levels")}>
          <li className="rounded-full bg-white px-3 py-1.5 text-accent" aria-current="true">A1</li>
          <li><span className="block rounded-full bg-white/15 px-3 py-1.5" aria-label="A2: coming soon">A2 · Soon</span></li>
          {LATER.map((level) => <li key={level} className="rounded-full bg-white/15 px-2.5 py-1.5" aria-label={`${level}: ${t("Locked")}`}>🔒 {level}</li>)}
        </ul>
        <div dir="ltr" className="relative mt-5" style={{ height }}>
          <svg viewBox={`0 0 ${WIDTH} ${height}`} className="absolute inset-0 size-full" fill="none" aria-hidden="true">
            <path d={d} stroke="#2f62c4" strokeOpacity="0.25" strokeWidth="30" strokeLinecap="round" />
            <path d={d} stroke="#eaf2ff" strokeWidth="24" strokeLinecap="round" strokeDasharray="1 0" />
          </svg>
          {course.units.map((unit) => {
            const first = sections.findIndex((section) => unit.sections.some((own) => own.id === section.id));
            if (first < 0) return null;
            const { y } = stop(first);
            return <h2 key={unit.id} className="absolute left-1/2 -translate-x-1/2 rounded-full bg-[#2f62c4]/85 px-3 py-1 text-[0.6875rem] font-semibold tracking-wide text-white uppercase" style={{ top: y - 96 }}>{t("Unit {n}", { n: unit.number })} · {unit.title}</h2>;
          })}
          <ol className="absolute inset-0">
            {sections.map((section, index) => {
              const unit = course.units.find((item) => item.sections.some((own) => own.id === section.id))!;
              return <LessonStop key={section.id} unit={unit} section={section} record={record} active={section.id === current?.id} index={index} />;
            })}
          </ol>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-[#2f62c4]/85 px-4 py-2 text-xs font-semibold text-white">{t("End of this level")}</div>
        </div>
      </div>
    </div>
  );
}

/** The roadmap now shows lessons as connected stops; selecting a card opens its reference content. */
export function CourseRoadmap({ course, unitId }: { course: Course; unitId?: string }) {
  const record = useLearner((p) => p.course);
  return <RoadMap course={course} record={record} unitId={unitId} />;
}

import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Hexagon, Pictogram, Scenery, unitColor } from "@/components/course/unit-art";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { StateBadge } from "@/components/ui/state-badge";
import { ACTIVITY_NAMES, activitiesOf, activityState, findSection, localRecommendation, sectionSummary, unitSummary } from "@/core/course/progress";
import type { Course, Section, Unit } from "@/core/course/types";
import { progressRepository } from "@/data/repositories/progress";
import { t } from "@/lib/i18n";
import { useLearner, type CourseRecord } from "@/lib/progress";

const LATER = ["B1", "B2", "C1", "C2"];

/* The road is drawn on a grid 360 wide; stops swing from side to side down it. */
const WIDTH = 360;
const STEP = 200;
const TOP = 96;
const COLUMNS = [100, 262, 140, 228];
const stop = (i: number) => ({ x: COLUMNS[i % COLUMNS.length]!, y: TOP + i * STEP });

/** Out to one side, round a bend and back to the next stop. */
function road(count: number) {
  let d = `M${stop(0).x} ${stop(0).y}`;
  for (let i = 1; i < count; i++) {
    const { x, y } = stop(i);
    const right = i % 2 === 1;
    const edge = right ? 262 : 100;
    d += ` H${edge} A82 ${STEP / 2} 0 0 ${right ? 1 : 0} ${edge} ${y} H${x}`;
  }
  return d;
}

function RoadMap({ course, record }: { course: Course; record: CourseRecord }) {
  const height = TOP + (course.units.length - 1) * STEP + 150;
  const d = road(course.units.length);
  const id = record.lastSection || localRecommendation(course, record, 0)?.sectionId || "";
  const current = findSection(course, id)?.unit.id ?? course.units[0]?.id;
  const here = useRef<HTMLLIElement>(null);
  // Brings the learner to their place on a long road.
  useEffect(() => {
    if (current !== course.units[0]?.id) here.current?.scrollIntoView({ block: "center" });
  }, []);

  return (
    <div className="relative -mx-4 -mt-6 -mb-[calc(8rem+env(safe-area-inset-bottom))] overflow-hidden bg-linear-to-b from-[#66a6f8] to-[#4f83ee] px-2 pt-5 pb-[calc(9rem+env(safe-area-inset-bottom))] text-white md:-mx-8 md:-my-10 md:pb-16">
      <Scenery width={WIDTH} height={720} />
      <div className="relative mx-auto max-w-[360px]">
        <h1 className="px-2 text-2xl text-white drop-shadow">{t("{level} roadmap", { level: course.level })}</h1>
        <ul className="mt-3 flex flex-wrap gap-1.5 px-2 text-xs font-semibold" aria-label={t("Levels")}>
          <li className="rounded-full bg-white px-3 py-1.5 text-accent" aria-current="true">A1</li>
          <li><span className="block rounded-full bg-white/15 px-3 py-1.5" aria-label="A2: coming soon">A2 · Soon</span></li>
          {LATER.map((level) => (
            <li key={level} className="rounded-full bg-white/15 px-2.5 py-1.5" aria-label={`${level}: ${t("Locked")}`}>🔒 {level}</li>
          ))}
        </ul>

        {/* Stays left to right in every interface language: it is a picture of a road. */}
        <div dir="ltr" className="relative mt-4" style={{ aspectRatio: `${WIDTH} / ${height}` }}>
          <svg viewBox={`0 0 ${WIDTH} ${height}`} className="absolute inset-0 size-full" fill="none" aria-hidden="true">
            <path d={d} stroke="#2f62c4" strokeOpacity="0.25" strokeWidth="34" strokeLinecap="round" transform="translate(0 5)" />
            <path d={d} stroke="#eaf2ff" strokeWidth="34" strokeLinecap="round" />
          </svg>
          <ol>
            {course.units.map((unit, i) => {
              const { x, y } = stop(i);
              const sum = unitSummary(record, unit);
              const cluster = course.clusters.find((c) => c.units[0] === unit.id);
              return (
                <li key={unit.id} ref={unit.id === current ? here : undefined}>
                  {cluster ? (
                    <h2 className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#2f62c4]/80 px-3 py-1 text-[0.6875rem] font-semibold tracking-wide whitespace-nowrap text-white uppercase" style={{ top: `${((y - 74) / height) * 100}%` }}>
                      {t(cluster.title)}
                    </h2>
                  ) : null}
                  <Link
                    to="/path"
                    search={{ unit: unit.id }}
                    aria-label={`${t("Unit {n}", { n: unit.number })}: ${unit.title}. ${t("{done} of {total} sections", { done: sum.sections, total: unit.sections.length })}`}
                    className="group absolute flex w-44 -translate-x-1/2 flex-col items-center text-center"
                    style={{ left: `${(x / WIDTH) * 100}%`, top: `calc(${(y / height) * 100}% - 3rem)` }}
                  >
                    <span className="relative flex h-[6.5rem] w-24 items-center justify-center transition-transform group-active:scale-95">
                      {unit.id === current ? <span className="absolute inset-2 rounded-full bg-white motion-safe:animate-ping [animation-duration:2.4s] opacity-30" /> : null}
                      <Hexagon unit={unit.number} />
                      <Pictogram unit={unit.number} className="relative size-12 text-white" />
                      {sum.state === "completed" ? (
                        <span className="absolute end-0 top-1 flex size-7 items-center justify-center rounded-full border-2 border-white bg-ok text-sm font-bold" aria-hidden="true">✓</span>
                      ) : null}
                    </span>
                    <span className="mt-1 text-[1.0625rem] leading-tight font-bold [text-shadow:0_2px_4px_rgb(20_50_120/0.55)]">{unit.title}</span>
                    {sum.state === "in_progress" ? (
                      <span className="mt-1 rounded-full bg-white px-2 py-0.5 text-xs font-bold text-accent">{sum.sections}/{unit.sections.length}</span>
                    ) : null}
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}

function SectionCard({ unit, section, record }: { unit: Unit; section: Section; record: CourseRecord }) {
  const sum = sectionSummary(record, section);
  const [light, dark] = unitColor(unit.number);
  const percent = sum.total ? Math.round((sum.done / sum.total) * 100) : 0;
  const next = activitiesOf(section).find((a) => activityState(record, section.id, a) !== "completed");
  return (
    <Link to="/course/$sectionId" params={{ sectionId: section.id }} className="block rounded-xl">
      <Card className="flex items-stretch gap-3 p-2 transition-shadow hover:shadow-md">
        <span className="relative flex w-28 shrink-0 items-center justify-center overflow-hidden rounded-lg sm:w-36" style={{ background: `linear-gradient(145deg, ${light}38, ${dark}5c)`, color: dark }}>
          <span className="absolute -top-5 -left-5 size-16 rounded-full bg-white/50" />
          <span className="absolute -right-6 -bottom-8 size-24 rounded-full bg-white/35" />
          <span className="relative flex size-16 items-center justify-center rounded-full bg-white shadow-card">
            <Pictogram unit={unit.number} className="size-9" />
          </span>
          <span className="absolute start-2 bottom-1.5 text-sm font-bold text-ink">{unit.number}.{section.number}</span>
        </span>
        <span className="flex min-w-0 flex-1 flex-col items-start py-1 pe-1">
          <StateBadge state={sum.state} className="uppercase" />
          <span className="mt-1.5 text-base leading-snug font-bold">{section.title}</span>
          <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">{section.goals[0]}</span>
          <span className="mt-auto flex w-full items-center gap-2 pt-2 text-xs font-semibold">
            <Progress className="h-1.5 flex-1" value={sum.done} max={sum.total} label={section.title} />
            {percent}%
          </span>
          <span className="mt-1.5 flex w-full items-center justify-between gap-2 text-xs text-muted">
            {sum.state === "in_progress" && next ? (
              <span className="font-semibold text-target-strong">{t("Next: {activity}", { activity: t(ACTIVITY_NAMES[next]) })}</span>
            ) : (
              <span>{t("{done} of {total} activities", { done: sum.done, total: sum.total })}</span>
            )}
            <ChevronRight className="size-4 shrink-0 rtl:rotate-180" aria-hidden="true" />
          </span>
        </span>
      </Card>
    </Link>
  );
}

function TopicPanel({ unit, section, record, curriculum }: { unit: Unit; section: Section; record: CourseRecord; curriculum: NonNullable<Unit["curriculum"]> }) {
  const [active, setActive] = useState<"main" | "grammar" | "words" | "ai">("main");
  return (
    <section className="grid gap-3 rounded-2xl border border-line bg-paper/50 p-3 sm:p-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{t("Topic {n}", { n: section.number })}</p>
        <h2 className="mt-1 text-lg font-bold">{section.title}</h2>
        <p className="mt-1 text-sm text-muted">{section.goals[0]}</p>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="group" aria-label={section.title}>
        <button type="button" aria-pressed={active === "main"} onClick={() => setActive("main")} className={`rounded-lg border px-3 py-3 text-sm font-semibold transition-colors ${active === "main" ? "border-accent bg-accent text-white" : "border-line bg-paper text-ink hover:border-accent"}`}>Main Learning</button>
        <button type="button" aria-pressed={active === "grammar"} onClick={() => setActive("grammar")} className={`rounded-lg border px-3 py-3 text-sm font-semibold transition-colors ${active === "grammar" ? "border-accent bg-accent text-white" : "border-line bg-paper text-ink hover:border-accent"}`}>Grammar</button>
        <button type="button" aria-pressed={active === "words"} onClick={() => setActive("words")} className={`rounded-lg border px-3 py-3 text-sm font-semibold transition-colors ${active === "words" ? "border-accent bg-accent text-white" : "border-line bg-paper text-ink hover:border-accent"}`}>New Words</button>
        <button type="button" aria-pressed={active === "ai"} onClick={() => setActive("ai")} className={`rounded-lg border px-3 py-3 text-sm font-semibold transition-colors ${active === "ai" ? "border-accent bg-accent text-white" : "border-line bg-paper text-ink hover:border-accent"}`}>Practice with AI</button>
      </div>
      {active === "main" ? (
        <Card>
          <h3 className="text-base font-bold">Main Learning</h3>
          <p className="mt-1 text-sm text-muted">Follow the sequence from listening and recognition to guided use.</p>
          <ol className="mt-3 grid list-decimal gap-2 ps-5 text-sm">
            {curriculum.mainLearningSequence.map((step) => <li key={step}>{step}</li>)}
          </ol>
          <div className="mt-3"><SectionCard unit={unit} section={section} record={record} /></div>
        </Card>
      ) : null}
      {active === "grammar" ? (
        <Card>
          <h3 className="text-base font-bold">Grammar</h3>
          <h4 className="mt-3 text-sm font-semibold">Basic</h4>
          <ul className="mt-2 grid list-disc gap-2 ps-5 text-sm">{curriculum.grammar.basic.map((item) => <li key={item}>{item}</li>)}</ul>
          <h4 className="mt-4 text-sm font-semibold">Advanced</h4>
          <ul className="mt-2 grid list-disc gap-2 ps-5 text-sm">{curriculum.grammar.advanced.map((item) => <li key={item}>{item}</li>)}</ul>
          <div className="mt-4 border-t border-line pt-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Core verbs</p>
            <ul className="mt-2 grid gap-2 text-sm">{curriculum.coreVerbs.map((item) => <li key={item.verb}><strong>{item.verb}</strong> — {item.focus}</li>)}</ul>
            <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-muted">Supporting links</p>
            <ul className="mt-2 grid gap-2 text-sm">{curriculum.supportingLinks.map((item) => <li key={item.verb}><strong>{item.verb}</strong> ↔ {item.core} — {item.focus}</li>)}</ul>
          </div>
        </Card>
      ) : null}
      {active === "words" ? (
        <Card>
          <h3 className="text-base font-bold">New Words</h3>
          <h4 className="mt-3 text-sm font-semibold">Basic</h4>
          <ul className="mt-2 grid grid-cols-2 gap-2 text-sm">{curriculum.newWords.basic.map((word) => <li key={word.fr} className="rounded-md bg-paper p-2"><strong lang="fr">{word.fr}</strong><span className="block text-muted">{word.en}</span></li>)}</ul>
          <h4 className="mt-4 text-sm font-semibold">Advanced</h4>
          <ul className="mt-2 grid grid-cols-2 gap-2 text-sm">{curriculum.newWords.advanced.map((word) => <li key={word.fr} className="rounded-md bg-paper p-2"><strong lang="fr">{word.fr}</strong><span className="block text-muted">{word.en}</span></li>)}</ul>
        </Card>
      ) : null}
      {active === "ai" ? (
        <Card>
          <h3 className="text-base font-bold">Practice with AI</h3>
          <p className="mt-2 text-sm leading-6">{curriculum.aiPracticeScope}</p>
          <Link to="/course/$sectionId" params={{ sectionId: section.id }} className="mt-3 inline-flex rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white">Start AI-supported practice</Link>
          <p className="mt-2 text-xs text-muted">AI practice is available from the lesson learning screen and uses the lesson context.</p>
        </Card>
      ) : null}
    </section>
  );
}

function UnitView({ unit, record }: { unit: Unit; record: CourseRecord }) {
  const sum = unitSummary(record, unit);
  const curriculum = unit.curriculum;
  useEffect(() => {
    window.scrollTo(0, 0);
    progressRepository.openUnit(unit);
  }, [unit.id]);
  return (
    <div>
      <Link to="/path" search={{}} className="text-sm font-semibold text-accent">← {t("Roadmap")}</Link>
      <p className="mt-3 text-sm text-muted">{t("Unit {n}", { n: unit.number })}</p>
      <h1 className="text-2xl">{unit.title}</h1>
      <p className="mt-1 text-sm text-muted">{unit.outcome}</p>
      <div className="mt-3 flex items-center gap-3 text-xs font-semibold">
        <Progress className="h-2 flex-1" value={sum.done} max={sum.total} label={unit.title} />
        {t("{done} of {total} sections", { done: sum.sections, total: unit.sections.length })}
      </div>
      {curriculum ? (
        <div className="mt-5 grid gap-5">
          {unit.sections.map((section) => <TopicPanel key={section.id} unit={unit} section={section} record={record} curriculum={curriculum} />)}
        </div>
      ) : (
        <ul className="mt-5 grid gap-4">
          {unit.sections.map((section) => <li key={section.id}><SectionCard unit={unit} section={section} record={record} /></li>)}
        </ul>
      )}
    </div>
  );
}

/** The road of units; a chosen unit opens as its own page of section cards. */
export function CourseRoadmap({ course, unitId }: { course: Course; unitId?: string }) {
  const record = useLearner((p) => p.course);
  const unit = course.units.find((u) => u.id === unitId);
  return unit ? <UnitView key={unit.id} unit={unit} record={record} /> : <RoadMap course={course} record={record} />;
}

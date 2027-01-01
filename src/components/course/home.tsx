import { Link } from "@tanstack/react-router";
import { ArrowRight, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { activityName, findSection, localRecommendation, unitSummary, type Recommendation } from "@/core/course/progress";
import type { Course } from "@/core/course/types";
import { t } from "@/lib/i18n";
import { useLearner, type CourseRecord } from "@/lib/progress";

const REASONS: Record<Recommendation["kind"], string> = {
  resume: "You started this and have not finished it.",
  mistakes: "You missed a question here. A little practice helps.",
  next: "The next section you have not started.",
  review: "You have mistakes waiting from earlier quizzes.",
};

function RecommendationCard({ course, record, mistakes }: { course: Course; record: CourseRecord; mistakes: number }) {
  const pick = localRecommendation(course, record, mistakes);
  const found = pick?.sectionId ? findSection(course, pick.sectionId) : null;
  return (
    <Card className="border-s-4 border-s-source">
      <h2 className="text-sm font-semibold text-muted">{t("Learning Recommendation")}</h2>
      {!pick ? <p className="mt-2 font-semibold">{t("Everything in this course is completed.")}</p> : null}
      {pick ? (
        <>
          <p className="mt-1 text-lg font-semibold">
            {found ? found.section.title : t("Review mistakes")}
          </p>
          <p className="text-sm text-muted">
            {found ? `${t("Unit {n}", { n: found.unit.number })} · ${found.unit.title}` : null}
            {found && pick.activity ? ` · ${t(activityName(found.section, pick.activity))}` : null}
          </p>
          <p className="mt-2 text-sm">{t(REASONS[pick.kind])}</p>
          <Button asChild className="mt-3 w-full">
            {!found ? (
              <Link to="/review">{t("Review mistakes")} <ArrowRight className="size-4" /></Link>
            ) : pick.activity ? (
              <Link to="/course/$sectionId/$activity" params={{ sectionId: found.section.id, activity: pick.activity }}>
                {pick.kind === "resume" ? t("Continue") : pick.activity === "practice" ? t("Write") : t("Practise")} <ArrowRight className="size-4" />
              </Link>
            ) : (
              <Link to="/course/$sectionId" params={{ sectionId: found.section.id }}>{t("Start")} <ArrowRight className="size-4" /></Link>
            )}
          </Button>
        </>
      ) : null}
    </Card>
  );
}

export function CourseHome({ course }: { course: Course }) {
  const record = useLearner((p) => p.course);
  const streak = useLearner((p) => p.streak);
  const wrong = useLearner((p) => p.wrong);
  const units = course.units.map((u) => ({ unit: u, sum: unitSummary(record, u) }));
  const done = units.reduce((n, u) => n + u.sum.done, 0);
  const total = units.reduce((n, u) => n + u.sum.total, 0);
  const sections = units.reduce((n, u) => n + u.sum.sections, 0);
  const sectionTotal = units.reduce((n, u) => n + u.unit.sections.length, 0);
  return (
    <div className="grid gap-4">
      <section className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-[#66a6f8] via-[#568fe9] to-[#456fd1] p-5 text-white shadow-lg">
        <span aria-hidden="true" className="absolute -end-8 -top-10 -z-10 size-40 rounded-full bg-white/15" />
        <span aria-hidden="true" className="absolute -bottom-12 start-1/3 -z-10 size-36 rounded-full bg-white/10" />
        <p className="text-sm font-semibold text-white/80">{t("Your learning journey")}</p>
        <div className="mt-1 flex items-end justify-between gap-3">
          <h1 className="text-3xl font-bold">{course.level}</h1>
          <p className="rounded-full bg-white/20 px-3 py-1 text-sm font-semibold">{t("Day streak")}: {streak}</p>
        </div>
        <p className="mt-2 text-sm text-white/90">{t("{done} of {total} sections completed", { done: sections, total: sectionTotal })}</p>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/25">
          <div className="h-full rounded-full bg-white" style={{ width: `${sectionTotal ? (sections / sectionTotal) * 100 : 0}%` }} />
        </div>
      </section>
      <RecommendationCard course={course} record={record} mistakes={wrong.length} />
      <Card>
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-lg">{t("Your roadmap")}</h2>
          <p className="text-sm text-muted">{t("{level} progress", { level: course.level })}</p>
        </div>
        <p className="mt-1 text-sm text-muted">{t("{done} of {total} sections completed", { done: sections, total: sectionTotal })}</p>
        <Progress className="mt-2" value={done} max={total} label={t("{level} progress", { level: course.level })} />
        <ul className="mt-4 grid gap-3">
          {course.clusters.map((cluster) => {
            const own = units.filter((u) => cluster.units.includes(u.unit.id));
            const d = own.reduce((n, u) => n + u.sum.done, 0);
            const all = own.reduce((n, u) => n + u.sum.total, 0);
            return (
              <li key={cluster.id}>
                <Link to="/path" className="flex justify-between gap-3 text-sm font-medium">
                  <span>{t(cluster.title)}</span>
                  <span className="text-muted">{all ? Math.round((d / all) * 100) : 0}%</span>
                </Link>
                <Progress className="mt-1 h-1.5" value={d} max={all} label={t(cluster.title)} />
              </li>
            );
          })}
        </ul>
        <Button asChild variant="secondary" className="mt-4 w-full"><Link to="/path">{t("Open the roadmap")}</Link></Button>
      </Card>
      <div className="grid grid-cols-1 gap-3">
        <Button asChild variant="secondary" className="h-auto min-h-14 px-2 text-center">
          <Link to="/review"><RotateCcw className="size-4 shrink-0" />{t("Review mistakes")}{wrong.length ? ` (${wrong.length})` : ""}</Link>
        </Button>
      </div>
    </div>
  );
}

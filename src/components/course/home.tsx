import { Link } from "@tanstack/react-router";
import { ArrowRight, Mic, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { ACTIVITY_NAMES, findSection, localRecommendation, unitSummary, type Recommendation } from "@/core/course/progress";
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
            {pick.activity ? ` · ${t(ACTIVITY_NAMES[pick.activity])}` : null}
          </p>
          <p className="mt-2 text-sm">{t(REASONS[pick.kind])}</p>
          <Button asChild className="mt-3 w-full">
            {!found ? (
              <Link to="/review">{t("Review mistakes")} <ArrowRight className="size-4" /></Link>
            ) : pick.activity ? (
              <Link to="/course/$sectionId/$activity" params={{ sectionId: found.section.id, activity: pick.activity }}>
                {pick.kind === "resume" ? t("Continue") : t("Practise")} <ArrowRight className="size-4" />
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
  return (
    <div className="grid gap-3">
      <RecommendationCard course={course} record={record} mistakes={wrong.length} />
      <Card>
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-lg">{t("{level} progress", { level: course.level })}</h2>
          <p className="text-sm text-muted">{t("Day streak")}: <strong className="text-ink">{streak}</strong></p>
        </div>
        <p className="mt-1 text-sm text-muted">{t("{done} of {total} sections completed", { done: sections, total: units.reduce((n, u) => n + u.unit.sections.length, 0) })}</p>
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
      <div className="grid grid-cols-2 gap-3">
        <Button asChild variant="secondary" className="h-auto min-h-14 px-2 text-center">
          <Link to="/review"><RotateCcw className="size-4 shrink-0" />{t("Review mistakes")}{wrong.length ? ` (${wrong.length})` : ""}</Link>
        </Button>
        <Button asChild variant="secondary" className="h-auto min-h-14 px-2 text-center">
          <Link to="/speak"><Mic className="size-4 shrink-0" />{t("Speak a sentence")}</Link>
        </Button>
      </div>
    </div>
  );
}

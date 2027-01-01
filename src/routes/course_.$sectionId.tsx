import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, Ear, GraduationCap, Library, MessagesSquare, Mic, PenLine, Play, Sparkles } from "lucide-react";
import { useEffect } from "react";
import { useSection } from "@/components/course/use-course";
import { MarkdownContent } from "@/components/course/markdown-content";
import { EmptyState, LoadingState } from "@/components/ui/states";
import { StateBadge } from "@/components/ui/state-badge";
import { ACTIVITY_NAMES, activitiesOf, activityState, allSections, sectionSummary, type Activity } from "@/core/course/progress";
import { progressRepository } from "@/data/repositories/progress";
import { t } from "@/lib/i18n";
import { useHydrated } from "@/lib/progress";

export const Route = createFileRoute("/course_/$sectionId")({ component: SectionRoute });

function SectionRoute() {
  const hydrated = useHydrated();
  const { sectionId } = Route.useParams();
  return hydrated ? <LessonContentPage key={sectionId} sectionId={sectionId} /> : <LoadingState />;
}

function LessonContentPage({ sectionId }: { sectionId: string }) {
  const { course, record, unit, section } = useSection(sectionId);
  useEffect(() => {
    window.scrollTo(0, 0);
    if (unit && section) progressRepository.openSection(unit, section);
  }, [unit, section]);

  if (!course || !unit || !section) {
    return <EmptyState title={t("This lesson was not found.")}><Link to="/path" className="font-semibold text-accent">{t("Roadmap")}</Link></EmptyState>;
  }

  const lessons = allSections(course);
  const lessonIndex = lessons.findIndex((lesson) => lesson.id === section.id);
  const previous = lessonIndex > 0 ? lessons[lessonIndex - 1] : null;
  const next = lessons[lessonIndex + 1];
  const lessonUnlocked = !previous || sectionSummary(record, previous).state === "completed";
  const core = sectionSummary(record, section);
  const learnState = activityState(record, section.id, "learn");
  const integratedState = activityState(record, section.id, "integrated");
  const expressions = section.supplemental?.flatMap((lesson) => lesson.expressions) ?? [];
  const additionalActivities = activitiesOf(section).filter((activity) => !["learn", "integrated"].includes(activity));
  const activityIcons: Record<Activity, typeof Ear> = {
    learn: BookOpen, compare: GraduationCap, listen: Ear, speak: Mic, practice: PenLine,
    review: BookOpen, reallife: MessagesSquare, integrated: Sparkles,
  };

  return (
    <div className="mx-auto grid max-w-3xl gap-5">
      <div>
        <Link to="/path" className="text-sm font-semibold text-accent">← {t("Roadmap")}</Link>
        <p className="mt-3 text-sm text-muted">{t("Unit {n}", { n: unit.number })} · {unit.title}</p>
        <h1 className="mt-1 text-2xl font-bold">{section.title}</h1>
        <p className="mt-2 text-sm leading-6 text-muted">{section.goals[0] ?? section.task}</p>
      </div>

      <section className="rounded-2xl border border-line bg-card p-4 shadow-card">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-semibold"><BookOpen className="size-5 text-accent" />{t("Section-based Learning")}</div>
          <StateBadge state={learnState} />
        </div>
        <p className="mt-2 text-sm leading-6 text-muted">{t("Learn step by step through listening, speaking, language discovery and reading.")}</p>
        {lessonUnlocked ? (
          <Link to="/course/$sectionId/$activity" params={{ sectionId: section.id, activity: "learn" }} className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2 text-sm font-bold text-white">
            <Play className="size-4" />{learnState === "in_progress" ? t("Continue Learning") : learnState === "completed" ? t("Review Learning") : t("Start Learning")}
          </Link>
        ) : <p className="mt-3 text-xs font-medium text-muted">{t("Complete the previous lesson to unlock this learning path. Lesson content remains available for preview.")}</p>}
      </section>

      <section className="grid gap-3 sm:grid-cols-2" aria-label={t("Lesson Content")}>
        <Link to="/course/$sectionId/$activity" params={{ sectionId: section.id, activity: "grammar" }} className="flex min-h-24 items-center gap-3 rounded-xl border border-line bg-card p-4 shadow-card transition-colors hover:border-accent hover:bg-paper">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent"><GraduationCap className="size-6" /></span>
          <span className="min-w-0 flex-1"><span className="block font-bold">{t("Grammar")}</span><span className="mt-1 block text-xs text-muted">{t("Basic and optional Advanced explanations")}</span></span>
        </Link>
        <Link to="/course/$sectionId/$activity" params={{ sectionId: section.id, activity: "new-words" }} className="flex min-h-24 items-center gap-3 rounded-xl border border-line bg-card p-4 shadow-card transition-colors hover:border-accent hover:bg-paper">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent"><Library className="size-6" /></span>
          <span className="min-w-0 flex-1"><span className="block font-bold">{t("New Words")}</span><span className="mt-1 block text-xs text-muted">{t("Basic and optional Advanced vocabulary")}</span></span>
        </Link>
      </section>

      {additionalActivities.length && lessonUnlocked ? (
        <section className="grid gap-2">
          <h2 className="text-sm font-bold text-muted">{t("Additional Learning Activities")}</h2>
          {additionalActivities.map((activity) => {
            const Icon = activityIcons[activity];
            return <Link key={activity} to="/course/$sectionId/$activity" params={{ sectionId: section.id, activity }} className="flex min-h-14 items-center gap-3 rounded-xl border border-line bg-card p-3 shadow-card hover:border-accent hover:bg-paper">
              <span className="flex size-9 items-center justify-center rounded-lg bg-accent-soft text-accent"><Icon className="size-5" /></span>
              <span className="min-w-0 flex-1 text-sm font-semibold">{t(ACTIVITY_NAMES[activity])}</span>
              <StateBadge state={activityState(record, section.id, activity)} />
            </Link>;
          })}
        </section>
      ) : null}

      <section className="rounded-2xl border border-line bg-card p-4 shadow-card">
        <div className="flex items-center gap-2 font-semibold"><MessagesSquare className="size-5 text-accent" />{t("Expressions")}</div>
        {expressions.length ? (
          <div className="mt-3 grid gap-3">
            {expressions.map((item, index) => <div key={`${item.title}-${index}`} className="border-s border-line ps-3">
              <h3 className="font-semibold">{item.title}</h3>
              <div className="mt-1 text-sm leading-6"><MarkdownContent text={item.body} lang="fr" /></div>
            </div>)}
          </div>
        ) : (
          <div className="mt-3 grid gap-2">
            {section.phrases.slice(0, 8).map((phrase) => <div key={phrase.id} className="flex flex-wrap items-baseline justify-between gap-2 rounded-lg bg-paper p-3">
              <strong lang="fr">{phrase.target}</strong><span className="text-sm text-muted">{phrase.source}</span>
            </div>)}
          </div>
        )}
      </section>

      <section className={`rounded-2xl border p-4 ${core.state === "completed" ? "border-ok/40 bg-ok/5" : "border-line bg-card"}`}>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-semibold"><Sparkles className="size-5 text-accent" />{t("Integrated Practice")}</div>
          <StateBadge state={integratedState} />
        </div>
        <p className="mt-2 text-sm leading-6 text-muted">{t("Apply what you learned through guided practice, an independent challenge and a final assessment.")}</p>
        {core.state === "completed" && lessonUnlocked ? (
          <Link to="/course/$sectionId/$activity" params={{ sectionId: section.id, activity: "integrated" }} className="mt-3 flex min-h-11 items-center justify-center gap-2 rounded-xl border border-accent bg-accent-soft px-4 py-2 text-sm font-bold text-accent">
            <Sparkles className="size-4" />{integratedState === "in_progress" ? t("Continue Integrated Practice") : integratedState === "completed" ? t("Review Integrated Practice") : t("Start Integrated Practice")}
          </Link>
        ) : (
          <p className="mt-3 text-xs font-medium text-muted">{t("Complete Section-based Learning to unlock Integrated Practice.")}</p>
        )}
      </section>

      {next && core.state === "completed" ? <Link to="/course/$sectionId" params={{ sectionId: next.id }} className="inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-card px-5 text-sm font-semibold shadow-sm hover:bg-paper">{t("Next Lesson")}</Link> : null}
    </div>
  );
}

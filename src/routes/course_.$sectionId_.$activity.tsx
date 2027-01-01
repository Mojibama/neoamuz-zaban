import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ActivityView } from "@/components/course/activities";
import { MarkdownContent } from "@/components/course/markdown-content";
import { PracticeWithAI } from "@/components/practice-with-ai";
import { VocabularyCards } from "@/components/course/vocabulary-cards";
import type { AiContext } from "@/lib/ai/prompt";
import { useSection } from "@/components/course/use-course";
import { EmptyState, LoadingState } from "@/components/ui/states";
import { activityName, activitiesOf, activityState, allSections, sectionSummary, type Activity } from "@/core/course/progress";
import { progressRepository } from "@/data/repositories/progress";
import { sectionContext } from "@/core/course/context";
import { levels, usePath } from "@/lib/learning";
import { t } from "@/lib/i18n";
import { useHydrated, useProgress } from "@/lib/progress";

export const Route = createFileRoute("/course_/$sectionId_/$activity")({ component: ActivityRoute });

function ActivityRoute() {
  const hydrated = useHydrated();
  const { sectionId, activity } = Route.useParams();
  return hydrated ? <ActivityPage key={`${sectionId}/${activity}`} sectionId={sectionId} activity={activity as Activity | "grammar" | "new-words" | "practice-with-ai"} /> : <LoadingState />;
}

function ActivityPage({ sectionId, activity }: { sectionId: string; activity: Activity | "grammar" | "new-words" | "practice-with-ai" }) {
  const navigate = useNavigate();
  const { course, record, unit, section } = useSection(sectionId);
  const { path } = usePath();
  const profile = useProgress((s) => s.profile);
  const aiContext = () => course && unit && section && path
    ? sectionContext(course, unit, section, record, levels(path, profile), activity as Activity)
    : null;
  const lessonPart = activity === "grammar" || activity === "new-words" || activity === "practice-with-ai";
  const lessons = course ? allSections(course) : [];
  const lessonIndex = section ? lessons.findIndex((lesson) => lesson.id === section.id) : -1;
  const previous = lessonIndex > 0 ? lessons[lessonIndex - 1] : null;
  const lessonLocked = Boolean(section && !lessonPart && previous && sectionSummary(record, previous).state !== "completed");
  const integratedLocked = Boolean(section && activity === "integrated" && sectionSummary(record, section).state !== "completed");
  const exists = Boolean(section && !lessonLocked && !integratedLocked && (lessonPart || activitiesOf(section).includes(activity)));
  useEffect(() => {
    window.scrollTo(0, 0);
    if (!unit || !section || !exists) return;
    progressRepository.openSection(unit, section);
    if (!lessonPart) progressRepository.start(unit, section, activity as Activity);
  }, [unit, section, exists, activity, lessonPart]);
  if (!course || !unit || !section)
    return <EmptyState title={t("This activity was not found.")}><Link to="/path" className="font-semibold text-accent">{t("Roadmap")}</Link></EmptyState>;
  if (lessonLocked)
    return <EmptyState title={t("Complete the previous lesson to unlock this activity.")}><Link to="/path" className="font-semibold text-accent">{t("Back to Roadmap")}</Link></EmptyState>;
  if (integratedLocked)
    return <EmptyState title={t("Complete Section-based Learning to unlock Integrated Practice.")}><Link to="/course/$sectionId/$activity" params={{ sectionId, activity: "learn" }} className="font-semibold text-accent">{t("Continue Learning")}</Link></EmptyState>;
  if (!exists)
    return <EmptyState title={t("This activity was not found.")}><Link to="/path" className="font-semibold text-accent">{t("Roadmap")}</Link></EmptyState>;
  if (lessonPart) return <LessonPartSlides section={section} unit={unit} part={activity} context={() => aiContext() ?? {
    source: course.source, target: course.target,
    sourceLevel: profile.proficiency[course.source] ?? course.level,
    targetLevel: profile.proficiency[course.target] ?? course.level,
    level: course.level, lessonTitle: section.title,
  }} />;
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


type Slide = { title: string; body: ReactNode };

function LessonPartSlides({
  section, unit, part, context,
}: {
  section: NonNullable<ReturnType<typeof useSection>["section"]>;
  unit: NonNullable<ReturnType<typeof useSection>["unit"]>;
  part: string;
  context: () => AiContext;
}) {
  const [index, setIndex] = useState(0);
  const [basicDone, setBasicDone] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const supplemental = section.supplemental ?? [];
  const grammarBlocks = supplemental.flatMap((lesson) => lesson.grammar);
  const vocabularyBlocks = supplemental.flatMap((lesson) => lesson.vocabulary);
  const slides: Slide[] = part === "grammar"
    ? grammarBlocks.length
      ? grammarBlocks.map((block) => ({ title: block.title, body: <MarkdownContent text={block.body} lang="fr" /> }))
      : [
          ...(section.grammar?.basic ?? unit.curriculum?.grammar.basic ?? []).map((item, i) => ({
            title: `Basic Grammar · ${i + 1}`,
            body: <MarkdownContent text={item} lang="fr" />,
          })),
          ...(section.grammar?.advanced ?? unit.curriculum?.grammar.advanced ?? []).map((item, i) => ({
            title: `Advanced Grammar · ${i + 1}`,
            body: <MarkdownContent text={item} lang="fr" />,
          })),
          ...(section.note ? [{ title: "In this lesson", body: <MarkdownContent text={section.note} lang="fr" /> }] : []),
        ]
    : part === "new-words"
      ? vocabularyBlocks.length
        ? vocabularyBlocks.map((block) => ({ title: block.title, body: <MarkdownContent text={block.body} lang="fr" /> }))
        : [
            ...(unit.curriculum?.newWords.basic ?? []).map((word, i) => ({
              title: `Basic New Words · ${i + 1}`,
              body: <p><strong lang="fr">{word.fr}</strong><span className="ms-2 text-muted">{word.en}</span></p>,
            })),
            ...(unit.curriculum?.newWords.advanced ?? []).map((word, i) => ({
              title: `Advanced New Words · ${i + 1}`,
              body: <p><strong lang="fr">{word.fr}</strong><span className="ms-2 text-muted">{word.en}</span></p>,
            })),
          ]
      : [
          {
            title: "Your conversation goal",
            body: <><p>{section.task}</p><ul className="mt-3 list-disc space-y-1 ps-5">{section.goals.map((goal) => <li key={goal}>{goal}</li>)}</ul></>,
          },
          {
            title: "Conversation model",
            body: <div className="grid gap-2">{section.dialogue.map((line) => <p key={line.id} className="rounded-lg bg-paper p-3"><span className="me-2 text-xs font-bold text-muted">{line.speaker}</span><span lang="fr">{line.text}</span></p>)}</div>,
          },
          {
            title: "Practise with AI",
            body: <><p>Use the lesson content in a short guided conversation. The assistant should stay within this lesson and previously learned material.</p><PracticeWithAI context={context} activity="conversation" only={["conversation", "vocabulary", "grammar", "correction", "review"]} /></>,
          },
        ];
  const safeSlides = slides.length ? slides : [{ title: "Lesson content", body: <p>There is no additional content for this section yet.</p> }];
  const current = safeSlides[index]!;
  useEffect(() => { window.scrollTo(0, 0); }, [part]);

  if (part === "grammar") {
    const basic = section.grammar?.basic ?? unit.curriculum?.grammar.basic ?? [];
    const advanced = section.grammar?.advanced ?? unit.curriculum?.grammar.advanced ?? [];
    const hasBasic = basic.length > 0 || grammarBlocks.length > 0 || Boolean(section.note);
    return (
      <div>
        <Link to="/course/$sectionId" params={{ sectionId: section.id }} className="text-sm font-semibold text-accent">← {section.title}</Link>
        <h1 className="mb-1 mt-3 text-2xl">Grammar</h1>
        <p className="mb-5 text-sm text-muted">{section.title}</p>
        <div className="space-y-4">
          {hasBasic ? (
            <section className="rounded-2xl border border-line bg-card p-5 shadow-card">
              <h2 className="mb-3 text-lg font-bold">Basic</h2>
              <div className="space-y-3 text-sm leading-7">
                {basic.map((item, i) => <MarkdownContent key={`basic-${i}`} text={item} lang="fr" />)}
                {grammarBlocks.map((block, i) => <div key={`lesson-grammar-${i}`}><h3 className="mb-1 font-semibold">{block.title}</h3><MarkdownContent text={block.body} lang="fr" /></div>)}
                {section.note ? <div><h3 className="mb-1 font-semibold">In this lesson</h3><MarkdownContent text={section.note} lang="fr" /></div> : null}
              </div>
            </section>
          ) : <p className="text-sm text-muted">There is no basic grammar content for this lesson yet.</p>}
          <button type="button" disabled={!hasBasic || basicDone} onClick={() => setBasicDone(true)} className="min-h-11 rounded-lg bg-accent px-5 text-sm font-semibold text-white disabled:opacity-50">
            {basicDone ? "Done ✓" : "Done"}
          </button>
          {basicDone && advanced.length > 0 ? (
            <button type="button" onClick={() => setShowAdvanced((value) => !value)} className="block min-h-11 rounded-lg border border-line px-5 text-sm font-semibold">
              {showAdvanced ? "Hide Advanced" : "Advanced"}
            </button>
          ) : null}
          {showAdvanced ? (
            <section className="rounded-2xl border border-line bg-card p-5 shadow-card">
              <h2 className="mb-3 text-lg font-bold">Advanced</h2>
              <div className="space-y-3 text-sm leading-7">{advanced.map((item, i) => <MarkdownContent key={`advanced-${i}`} text={item} lang="fr" />)}</div>
            </section>
          ) : null}
        </div>
      </div>
    );
  }

  if (part === "new-words") {
    const basic = unit.curriculum?.newWords.basic ?? [];
    const advanced = unit.curriculum?.newWords.advanced ?? [];
    return (
      <div>
        <Link to="/course/$sectionId" params={{ sectionId: section.id }} className="text-sm font-semibold text-accent">← {section.title}</Link>
        <h1 className="mb-1 mt-3 text-2xl">New Words</h1>
        <p className="mb-5 text-sm text-muted">{section.title}</p>
        <div className="space-y-4">
          <section className="space-y-3">
            <h2 className="text-lg font-bold">Basic</h2>
            <VocabularyCards blocks={vocabularyBlocks} basic={basic} advanced={advanced} tier="basic" phrases={section.phrases} />
          </section>
          <button type="button" disabled={!basic.length && !vocabularyBlocks.length || basicDone} onClick={() => setBasicDone(true)} className="min-h-11 rounded-lg bg-accent px-5 text-sm font-semibold text-white disabled:opacity-50">
            {basicDone ? "Done ✓" : "Done"}
          </button>
          {basicDone && advanced.length > 0 ? (
            <button type="button" onClick={() => setShowAdvanced((value) => !value)} className="block min-h-11 rounded-lg border border-line px-5 text-sm font-semibold">
              {showAdvanced ? "Hide Advanced" : "Advanced"}
            </button>
          ) : null}
          {showAdvanced ? (
            <section className="space-y-3">
              <h2 className="text-lg font-bold">Advanced</h2>
              <VocabularyCards blocks={vocabularyBlocks} basic={basic} advanced={advanced} tier="advanced" phrases={section.phrases} />
            </section>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div>
      <Link to="/course/$sectionId" params={{ sectionId: section.id }} className="text-sm font-semibold text-accent">← {section.title}</Link>
      <h1 className="mb-1 mt-3 text-2xl">{part === "new-words" ? "New Words" : part === "practice-with-ai" ? "Practice with AI" : "Grammar"}</h1>
      <p className="mb-4 text-sm text-muted">{section.title}</p>
      <section className="min-h-72 rounded-2xl border border-line bg-card p-5 shadow-card" aria-live="polite">
        <div className="mb-4 flex items-center justify-between gap-3"><span className="text-xs font-semibold uppercase tracking-wide text-muted">Slide {index + 1} of {safeSlides.length}</span><span className="text-xs font-semibold text-muted">{Math.round(((index + 1) / safeSlides.length) * 100)}%</span></div>
        <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-paper"><div className="h-full rounded-full bg-accent transition-all" style={{ width: `${((index + 1) / safeSlides.length) * 100}%` }} /></div>
        <h2 className="text-xl font-bold">{current.title}</h2>
        <div className="mt-4 text-sm leading-7">{current.body}</div>
      </section>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button type="button" disabled={index === 0} onClick={() => setIndex((value) => Math.max(0, value - 1))} className="min-h-11 rounded-lg border border-line px-4 text-sm font-semibold disabled:opacity-40">Previous</button>
        <span className="text-xs text-muted">{index + 1} / {safeSlides.length}</span>
        {index < safeSlides.length - 1 ? <button type="button" onClick={() => setIndex((value) => Math.min(safeSlides.length - 1, value + 1))} className="min-h-11 rounded-lg bg-accent px-5 text-sm font-semibold text-white">Next</button> : <Link to="/course/$sectionId" params={{ sectionId: section.id }} className="inline-flex min-h-11 items-center rounded-lg bg-accent px-5 text-sm font-semibold text-white">Finish</Link>}
      </div>
    </div>
  );
}

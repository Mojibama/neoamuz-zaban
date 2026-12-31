import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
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
  return hydrated ? <ActivityPage key={`${sectionId}/${activity}`} sectionId={sectionId} activity={activity} /> : <LoadingState />;
}

function ActivityPage({ sectionId, activity }: { sectionId: string; activity: string }) {
  const navigate = useNavigate();
  const { course, record, unit, section } = useSection(sectionId);
  const { path } = usePath();
  const profile = useProgress((s) => s.profile);
  const aiContext = () => course && unit && section && path
    ? sectionContext(course, unit, section, record, levels(path, profile), activity)
    : null;
  const lessonPart = ["grammar", "main-learning", "new-words", "practice-with-ai"].includes(activity);
  const exists = Boolean(section && (lessonPart || activitiesOf(section).includes(activity)));
  useEffect(() => {
    window.scrollTo(0, 0);
    if (!unit || !section || !exists) return;
    progressRepository.openSection(unit, section);
    if (!lessonPart) progressRepository.start(unit, section, activity as Activity);
  }, [unit, section, exists, activity, lessonPart]);
  if (!course || !unit || !section || !exists)
    return <EmptyState title={t("This activity was not found.")}><Link to="/path" className="font-semibold text-accent">{t("Roadmap")}</Link></EmptyState>;
  if (lessonPart) return <LessonPartSlides section={section} unit={unit} part={activity} />;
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

function LessonPartSlides({ section, unit, part }: { section: NonNullable<ReturnType<typeof useSection>["section"]>; unit: NonNullable<ReturnType<typeof useSection>["unit"]>; part: string }) {
  const [index, setIndex] = useState(0);
  const curriculum = unit.curriculum;
  const phrases = section.phrases;
  const dialogue = section.dialogue;
  const slides: Slide[] = part === "grammar" ? [
    { title: "The verb être", body: <><p><strong>Être</strong> means “to be”. In this lesson, use it to introduce yourself.</p><p className="mt-3 rounded-lg bg-paper p-3 text-lg" lang="fr">Je suis Alex.</p><p className="mt-1 text-sm text-muted">I am Alex.</p></> },
    { title: "A simple introduction", body: <><p>Place the subject before the correct form of <strong>être</strong>.</p><div className="mt-3 rounded-lg bg-paper p-3"><p lang="fr">Je + suis + prénom</p><p className="mt-2" lang="fr">Je suis Emma.</p></div></> },
    { title: "Useful greeting expressions", body: <><p>{section.note}</p><ul className="mt-3 grid gap-2">{phrases.slice(0, 4).map((p) => <li key={p.id} className="rounded-lg bg-paper p-3"><strong lang="fr">{p.target}</strong>{p.source ? <span className="block text-sm text-muted">{p.source}</span> : null}</li>)}</ul></> },
    { title: "Remember", body: <><p>Use <strong>Bonjour</strong> for most daytime first encounters, <strong>Bonsoir</strong> in the evening, and <strong>Salut</strong> informally.</p><p className="mt-3 text-sm text-muted">The grammar notes for this unit:</p><ul className="mt-2 list-disc ps-5 text-sm">{(curriculum?.grammar.basic ?? []).map((item) => <li key={item}>{item}</li>)}</ul></> },
  ] : part === "main-learning" ? [
    { title: "Listen and recognise", body: <><p>Start by recognising the sound and purpose of each greeting.</p><ul className="mt-3 grid gap-2">{phrases.slice(0, 4).map((p) => <li key={p.id} className="rounded-lg bg-paper p-3"><strong lang="fr">{p.target}</strong><span className="block text-sm text-muted">{p.source}</span></li>)}</ul></> },
    { title: "Introduce yourself", body: <><p>Use this short pattern to say who you are.</p><p className="mt-3 rounded-lg bg-paper p-4 text-xl" lang="fr">Je suis Alex.</p><p className="mt-1 text-sm text-muted">I am Alex.</p></> },
    { title: "Follow the dialogue", body: <div className="grid gap-2">{dialogue.map((line) => <p key={line.id} className="rounded-lg bg-paper p-3"><span className="me-2 text-xs font-bold text-muted">{line.speaker}</span><span lang="fr">{line.text}</span></p>)}</div> },
    { title: "Try it yourself", body: <><p>{section.task}</p><ol className="mt-3 list-decimal space-y-2 ps-5 text-sm">{section.exercises.map((exercise) => <li key={exercise.id}>{exercise.prompt}</li>)}</ol></> },
  ] : part === "new-words" ? [
    { title: "Greetings", body: <div className="grid gap-3">{phrases.slice(0, 4).map((p) => <div key={p.id} className="rounded-lg bg-paper p-3"><strong className="text-lg" lang="fr">{p.target}</strong><span className="mt-1 block text-sm text-muted">{p.source}</span></div>)}</div> },
    { title: "First introductions", body: <div className="grid gap-3">{phrases.slice(4).map((p) => <div key={p.id} className="rounded-lg bg-paper p-3"><strong className="text-lg" lang="fr">{p.target}</strong><span className="mt-1 block text-sm text-muted">{p.source}</span></div>)}</div> },
    { title: "Say the expressions", body: <><p>Read each expression aloud and focus on recognising it when you hear it.</p><p className="mt-3 rounded-lg bg-paper p-3" lang="fr">Bonjour · Salut · Bonsoir · Au revoir</p></> },
  ] : [
    { title: "Your conversation goal", body: <><p>{curriculum?.aiPracticeScope ?? "Practise the greetings and introductions from this lesson."}</p><p className="mt-3">{section.task}</p></> },
    { title: "Conversation model", body: <div className="grid gap-2">{dialogue.map((line) => <p key={line.id} className="rounded-lg bg-paper p-3"><span className="me-2 text-xs font-bold text-muted">{line.speaker}</span><span lang="fr">{line.text}</span></p>)}</div> },
    { title: "Your turn", body: <><p>Imagine you are meeting someone for the first time. Complete this short exchange using your own name.</p><div className="mt-3 grid gap-2 rounded-lg bg-paper p-3"><p lang="fr">A: Bonjour !</p><p lang="fr">B: Bonjour !</p><p lang="fr">A: Je suis …</p><p lang="fr">B: Je suis … Enchanté(e) !</p><p lang="fr">A: Au revoir !</p></div><p className="mt-3 text-sm text-muted">Use the existing practice activity for interactive practice if it is available in this lesson.</p>{activitiesOf(section).includes("practice") ? <Link to="/course/$sectionId/$activity" params={{ sectionId: section.id, activity: "practice" }} className="mt-3 inline-flex rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white">Open practice activity</Link> : null}</> },
  ];
  const current = slides[index]!;
  useEffect(() => { window.scrollTo(0, 0); }, [part]);
  return (
    <div>
      <Link to="/course/$sectionId" params={{ sectionId: section.id }} className="text-sm font-semibold text-accent">← {section.title}</Link>
      <h1 className="mb-1 mt-3 text-2xl">{part === "main-learning" ? "Main Learning" : part === "new-words" ? "New Words" : part === "practice-with-ai" ? "Practice with AI" : "Grammar"}</h1>
      <p className="mb-4 text-sm text-muted">{section.title}</p>
      <section className="min-h-72 rounded-2xl border border-line bg-card p-5 shadow-card" aria-live="polite">
        <div className="mb-4 flex items-center justify-between gap-3"><span className="text-xs font-semibold uppercase tracking-wide text-muted">Slide {index + 1} of {slides.length}</span><span className="text-xs font-semibold text-muted">{Math.round(((index + 1) / slides.length) * 100)}%</span></div>
        <div className="mb-4 h-1.5 overflow-hidden rounded-full bg-paper"><div className="h-full rounded-full bg-accent transition-all" style={{ width: `${((index + 1) / slides.length) * 100}%` }} /></div>
        <h2 className="text-xl font-bold">{current.title}</h2>
        <div className="mt-4 text-sm leading-7">{current.body}</div>
      </section>
      <div className="mt-4 flex items-center justify-between gap-3">
        <button type="button" disabled={index === 0} onClick={() => setIndex((value) => Math.max(0, value - 1))} className="min-h-11 rounded-lg border border-line px-4 text-sm font-semibold disabled:opacity-40">Previous</button>
        <span className="text-xs text-muted">{index + 1} / {slides.length}</span>
        {index < slides.length - 1 ? <button type="button" onClick={() => setIndex((value) => Math.min(slides.length - 1, value + 1))} className="min-h-11 rounded-lg bg-accent px-5 text-sm font-semibold text-white">Next</button> : <Link to="/course/$sectionId" params={{ sectionId: section.id }} className="inline-flex min-h-11 items-center rounded-lg bg-accent px-5 text-sm font-semibold text-white">Finish</Link>}
      </div>
    </div>
  );
}

import { Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Plus, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { BlockView } from "@/components/engine/blocks";
import { ExerciseCard } from "@/components/engine/exercise";
import { Lang } from "@/components/engine/text";
import { PracticeWithAI } from "@/components/practice-with-ai";
import { Button } from "@/components/ui/button";
import { catalog, lessonExercises, vocabEntries, type LearningPath, type Lesson } from "@/core/content";
import type { Stage } from "@/core/content/schema";
import { isGraded } from "@/core/engine/check";
import { t } from "@/lib/i18n";
import { lessonContext } from "@/lib/learning";
import { activeProgress, useProgress } from "@/lib/progress";

export const STAGE_NAMES: Record<Stage["type"], string> = {
  context: "Situation",
  concept: "The idea",
  target: "How it is said",
  compare: "Comparison",
  pitfalls: "Common mistakes",
  guided: "Guided practice",
  independent: "On your own",
  review: "Review",
};

/** Steps through a lesson: one screen per block group, then one per exercise. */
export function LessonPlayer({ path, lesson }: { path: LearningPath; lesson: Lesson }) {
  const screens = lesson.stages.flatMap((stage) => [
    ...(stage.blocks.length ? [{ stage, exercise: undefined }] : []),
    ...stage.exercises.map((exercise) => ({ stage, exercise })),
  ]);
  const graded = lessonExercises(lesson).filter(isGraded).length;
  const [index, setIndex] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [answerCorrect, setAnswerCorrect] = useState<boolean | null>(null);
  const [right, setRight] = useState(0);
  const finished = useRef(false);
  const finishLesson = useProgress((s) => s.finishLesson);
  const recordExercise = useProgress((s) => s.recordExercise);
  const recordConversation = useProgress((s) => s.recordConversation);
  const openLesson = useProgress((s) => s.openLesson);
  const addCard = useProgress((s) => s.addLeitnerCard);
  const cards = useProgress((s) => s.paths[path.id]?.leitnerCards);

  const screen = screens[index];
  const score = graded ? Math.round((right / graded) * 100) : 100;
  const passed = score >= lesson.completion.minScore;
  const words = vocabEntries(catalog, path, lesson.vocabulary);
  const context = () => {
    const state = useProgress.getState();
    return lessonContext(path, lesson, state.profile, state.paths[path.id] ?? activeProgress(state));
  };
  const talk = (activity: string) => recordConversation(lesson.id, activity, path.id);

  useEffect(() => {
    if (path.id === useProgress.getState().activePathId) openLesson(lesson.id);
  }, [lesson.id]);
  useEffect(() => {
    if (!screen && !finished.current) {
      finished.current = true;
      finishLesson(lesson.id, score, passed, path.id);
    }
  }, [screen]);

  const restart = () => {
    finished.current = false;
    setIndex(0);
    setRight(0);
    setAnswered(false);
    setAnswerCorrect(null);
  };
  const forward = () => {
    setIndex(index + 1);
    setAnswered(false);
    setAnswerCorrect(null);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-[70vh] rounded-3xl bg-[#fbf8f0] p-3 sm:p-5">
      <div className="flex items-center gap-3">
        <Link to="/learn/$pathId" params={{ pathId: path.id }} aria-label={t("Close")} className="text-muted">
          <X className="size-6" />
        </Link>
        <div role="progressbar" aria-valuenow={Math.min(index + 1, screens.length)} aria-valuemin={0} aria-valuemax={screens.length} className="h-3 flex-1 overflow-hidden rounded-full bg-[#e8e1d5]">
          <div className="h-full rounded-full bg-[#ed6a1a]" style={{ width: `${(Math.min(index + 1, screens.length) / screens.length) * 100}%` }} />
        </div>
      </div>
      {path.status === "demo" || lesson.placeholder || lesson.status === "draft" ? (
        <p className="mt-3 rounded-xl border border-dashed border-danger/50 bg-danger-soft px-3 py-2 text-sm font-semibold text-danger">
          {lesson.placeholder ? t("Placeholder demonstration, not course content.") : t("Draft preview.")}
        </p>
      ) : null}
      <Lang code={path.source} className="mt-4 text-sm font-semibold text-accent">{lesson.title}</Lang>

      {screen ? (
        <div key={index} className="slide-in">
          <h1 className="text-2xl">{screen.stage.title ?? t(STAGE_NAMES[screen.stage.type])}</h1>
          {index === 0 ? <Lang code={path.source} className="mt-1 text-muted">{lesson.objective}</Lang> : null}
          {screen.exercise ? (
            <div className="mt-4">
              <ExerciseCard
                exercise={screen.exercise}
                path={path}
                context={context}
                onConversation={talk}
                onDone={(result) => {
                  setAnswered(true);
                  setAnswerCorrect(result.correct);
                  if (result.correct === null) return;
                  if (result.correct) setRight((n) => n + 1);
                  recordExercise(screen.exercise!.id, lesson.id, screen.exercise!.concept, result.correct, path.id);
                }}
              />
            </div>
          ) : (
            <div className="mt-4 grid gap-3">
              {screen.stage.blocks.map((block, i) => <BlockView key={i} block={block} path={path} />)}
            </div>
          )}
          {!screen.exercise || answered ? (
            <div className="mt-5 flex gap-2">
              <Button variant="secondary" className="flex-1" disabled={index === 0} onClick={() => setIndex((n) => Math.max(0, n - 1))}>
                <ArrowLeft className="size-4 rtl:rotate-180" />
                {t("Back")}
              </Button>
              <Button size="lg" variant={answerCorrect === false ? "danger" : "success"} className="flex-1 rounded-2xl" onClick={forward}>{t("Continue")}</Button>
            </div>
          ) : (
            <Button variant="secondary" className="mt-5 w-full" disabled={index === 0} onClick={() => setIndex((n) => Math.max(0, n - 1))}>
              <ArrowLeft className="size-4 rtl:rotate-180" />
              {t("Back")}
            </Button>
          )}
        </div>
      ) : (
        <div className="stagger mt-6">
          <div className="rounded-3xl bg-card p-6 text-center shadow-card">
            {graded ? <p className="font-display text-5xl">{score}%</p> : null}
            <p className="mt-2 text-lg font-semibold">{passed ? t("Step complete!") : t("{n}% needed to pass", { n: lesson.completion.minScore })}</p>
          </div>
          {words.length ? (
            <ul className="mt-4 grid gap-2">
              {words.map((w) => {
                const saved = cards?.some((c) => c.vocabId === w.id);
                return (
                  <li key={w.id} className="flex items-center gap-3 rounded-xl bg-card px-4 py-3 shadow-card">
                    <span className="min-w-0 flex-1">
                      <Lang code={path.target} className="font-display text-xl">{w.expression}</Lang>
                      <Lang code={path.source} className="text-muted">{w.meaning}</Lang>
                    </span>
                    <Button
                      variant="secondary"
                      disabled={saved}
                      onClick={() =>
                        addCard(
                          { target: w.expression, base: w.meaning, example: w.example, exampleTranslation: w.exampleTranslation, pronunciation: w.pronunciation, vocabId: w.id, concept: w.concept, level: w.level },
                          path.id,
                        )
                      }
                    >
                      {saved ? <Check className="size-4" /> : <Plus className="size-4" />}
                      {t("Leitner")}
                    </Button>
                  </li>
                );
              })}
            </ul>
          ) : null}
          <PracticeWithAI activity="review" context={context} onOpen={talk} />
          <div className="mt-4 grid gap-3">
            <Button variant="secondary" size="lg" onClick={() => { finished.current = false; setIndex(screens.length - 1); }}>
              <ArrowLeft className="size-4 rtl:rotate-180" />{t("Back")}
            </Button>
            {!passed ? <Button size="lg" onClick={restart}>{t("Try again")}</Button> : null}
            <Button asChild variant="secondary" size="lg">
              <Link to="/learn/$pathId" params={{ pathId: path.id }}>{t("Back to roadmap")}</Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

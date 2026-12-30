import { config } from "@/config/language-pair";
import { t } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Square, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { QuizRunner } from "@/components/quiz-runner";
import { Button } from "@/components/ui/button";
import { course, isOpen, lessonQuestions, partsOf, verbIdsOf, type CourseLesson } from "@/data/course";
import { verbById } from "@/data/verbs";
import { cn } from "@/lib/cn";
import { useHydrated, useProgress, useLearner } from "@/lib/progress";
import { speak, speakSequence } from "@/lib/speech";
import { PARTS, type Part } from "@/lib/swipe";

export const Route = createFileRoute("/lessons_/$lessonId_/$part")({ component: PartRoute });

function PartRoute() {
  const { lessonId, part } = Route.useParams();
  const lesson = course.find((l) => l.id === lessonId && isOpen(l.level));
  if (!lesson || !partsOf(lesson).includes(part as Part)) return <Link to="/lessons">← {t("Lessons")}</Link>;
  return <PartPage key={`${lessonId}/${part}`} lesson={lesson} part={part as Part} />;
}

function PartPage({ lesson, part }: { lesson: CourseLesson; part: Part }) {
  const hydrated = useHydrated();
  const open = useProgress((s) => s.openLesson);
  const save = useProgress((s) => s.saveScore);
  useEffect(() => {
    if (hydrated) open(lesson.id);
    window.scrollTo(0, 0);
  }, [hydrated, lesson.id, open]);
  const parts = partsOf(lesson);
  const next = parts[parts.indexOf(part) + 1];
  const [questions] = useState(() => [...lessonQuestions(lesson)].sort(() => Math.random() - 0.5).slice(0, 12));

  return (
    <div>
      <Link to="/lessons/$lessonId" params={{ lessonId: lesson.id }} className="text-sm font-semibold text-accent">
        ← {lesson.title}
      </Link>
      <h1 className="mt-2 text-3xl capitalize">{t(part)}</h1>
      <div className="mt-3 flex gap-2" aria-hidden="true">
        {parts.map((item) => (
          <span key={item} className={cn("h-1.5 flex-1 rounded-full", item === part ? "bg-accent" : "bg-accent/15")} />
        ))}
      </div>

      {part === "reading" ? <Reading lesson={lesson} /> : null}
      {part === "grammar" ? <Grammar lesson={lesson} /> : null}
      {part === "conversation" ? <Conversation lesson={lesson} /> : null}
      {part === "quiz" ? (
        <QuizRunner questions={questions} onDone={(percent) => save(lesson.id, percent)} />
      ) : null}

      {next ? (
        <Button asChild size="lg" className="mt-6 w-full">
          <Link to="/lessons/$lessonId/$part" params={{ lessonId: lesson.id, part: next }} replace>
            <span className="capitalize">{t("Next: {title}", { title: t(next) })}</span>
          </Link>
        </Button>
      ) : null}
    </div>
  );
}

function Reading({ lesson }: { lesson: CourseLesson }) {
  const reading = lesson.reading!;
  const newWords = lesson.words ?? [];
  const [english, setEnglish] = useState(false);
  const [playing, setPlaying] = useState(-1);
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => () => stop.current?.(), []);
  const cards = useLearner((s) => s.leitnerCards);
  const addCard = useProgress((s) => s.addLeitnerCard);
  const hydrated = useHydrated();
  return (
    <div className="mt-5">
      <h2 className="text-2xl">{reading.title}</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button
          variant={playing >= 0 ? "danger" : "primary"}
          onClick={() => {
            if (playing >= 0) {
              stop.current?.();
              setPlaying(-1);
            } else stop.current = speakSequence(reading.paragraphs.map((p) => p.target), setPlaying);
          }}
        >
          {playing >= 0 ? <Square className="size-4" /> : <Volume2 className="size-4" />}
          {playing >= 0 ? t("Stop") : t("Listen")}
        </Button>
        <Button variant="secondary" onClick={() => setEnglish(!english)}>
          {english ? t("Hide {base}", { base: config.base.name }) : t("Show {base}", { base: config.base.name })}
        </Button>
      </div>
      {reading.paragraphs.map((p, i) => (
        <div key={i} className={cn("-mx-2 mt-3 rounded-lg px-2 py-1", playing === i && "bg-accent-soft")}>
          <p className="text-lg leading-8">{p.target}</p>
          {english ? <p className="mt-1 text-sm text-muted">{p.base}</p> : null}
        </div>
      ))}

      <h2 className="mt-8 text-2xl">{t("New words")}</h2>
      <ul className="mt-3 grid gap-2">
        {newWords.map((w, i) => {
          const saved = cards.some((c) => c.target === w.target);
          return (
            <li key={w.target} className="flex items-center justify-between gap-2 rounded-lg bg-card px-4 py-3 shadow-card">
              <Link to="/word/$ref" params={{ ref: `l-${lesson.id}~${i}` }} className="min-w-0 flex-1 text-left">
                <span className="block font-medium">{w.target}</span>
                <span className="block text-sm text-muted">{w.base}</span>
              </Link>
              <Button variant={saved ? "success" : "secondary"} disabled={saved || !hydrated} onClick={() => addCard({ target: w.target, base: w.base })}>
                {saved ? "✓" : `+ ${t("Leitner")}`}
              </Button>
            </li>
          );
        })}
      </ul>

      <h2 className="mt-8 text-2xl">{t("Five verbs")}</h2>
      <ul className="mt-3 grid gap-2">
        {verbIdsOf(lesson).map((id) => {
          const verb = verbById.get(id);
          return verb ? (
            <li key={id}>
              <Link to="/verbs/$verbId" params={{ verbId: id }} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-card px-4 py-3">
                <span className="font-display text-xl">{verb.infinitive}</span>
                <span className="text-sm text-muted">{verb.meaning} →</span>
              </Link>
            </li>
          ) : null;
        })}
      </ul>
    </div>
  );
}

function Grammar({ lesson }: { lesson: CourseLesson }) {
  return (
    <div className="mt-5 grid gap-4">
      {lesson.grammar.map((section, i) => (
        <details key={section.heading} open={i === 0} className="rounded-xl bg-card p-5 shadow-card">
          <summary className="cursor-pointer font-display text-xl">{section.heading}</summary>
          <p className="mt-2 text-sm leading-6">{section.text}</p>
          {section.table ? (
            <div className="mt-3 overflow-x-auto" onTouchStart={(e) => e.stopPropagation()}>
              <table className="w-full text-left text-sm">
                <thead className="text-accent">
                  <tr>{section.table.head.map((cell, i) => <th key={i} className="px-2 py-2">{cell}</th>)}</tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, i) => (
                    <tr key={i} className="border-t border-line">
                      {row.map((cell, j) => <td key={j} className="px-2 py-2 align-top">{cell}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : null}
          <ul className="mt-3 grid gap-2">
            {section.examples.map((ex) => (
              <li key={ex.target}>
                <button type="button" className="w-full rounded-lg bg-accent-soft px-3 py-2 text-left" onClick={() => speak(ex.target)}>
                  <span className="block font-medium">{ex.target}</span>
                  <span className="block text-sm text-muted">{ex.base}</span>
                </button>
              </li>
            ))}
          </ul>
        </details>
      ))}
      {lesson.drill?.length ? (
        <section className="rounded-xl bg-card p-5 shadow-card">
          <h2 className="text-xl">{t("Practice")}</h2>
          {lesson.drill.map((item) => (
            <details key={item.q} className="mt-3 rounded-lg bg-accent-soft px-3 py-2">
              <summary className="cursor-pointer">{item.q}</summary>
              <p className="mt-2 font-semibold text-accent">{item.a}</p>
            </details>
          ))}
        </section>
      ) : null}
    </div>
  );
}

function Conversation({ lesson }: { lesson: CourseLesson }) {
  const [playing, setPlaying] = useState(-1);
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => () => stop.current?.(), []);
  const { title, lines } = lesson.conversation!;
  return (
    <div className="mt-5">
      <h2 className="text-2xl">{title}</h2>
      <Button
        variant="secondary"
        className="mt-3"
        onClick={() => {
          if (playing >= 0) {
            stop.current?.();
            setPlaying(-1);
          } else stop.current = speakSequence(lines.map((l) => l.target), setPlaying);
        }}
      >
        {playing >= 0 ? t("Stop") : t("Play all")}
      </Button>
      <ol className="mt-4 grid gap-3">
        {lines.map((line, i) => (
          <li key={i} className={cn("flex", line.speaker === "B" ? "justify-end" : "justify-start")}>
            <button
              type="button"
              onClick={() => speak(line.target)}
              className={cn("max-w-[90%] rounded-xl border px-4 py-3 text-left", playing === i ? "border-accent bg-accent-soft" : "border-line bg-card")}
            >
              <span className="block text-xs font-medium text-muted">{line.name}</span>
              <span className="block">{line.target}</span>
              <span className="block text-sm text-muted">{line.pron}</span>
              <span className="mt-1 block text-sm">{line.base}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

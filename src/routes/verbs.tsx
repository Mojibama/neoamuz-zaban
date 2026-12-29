import { createFileRoute, Link } from "@tanstack/react-router";
import { lessonBlurb, lessons, pronunciationKey, verbsInLesson } from "@/data/verbs";
import { MasteryDots } from "@/components/mastery";
import { buttonVariants } from "@/components/ui/button";
import { useHydrated, useLearner } from "@/lib/progress";

export const Route = createFileRoute("/verbs")({ component: VerbsPage });

function VerbsPage() {
  const hydrated = useHydrated();
  const mastery = useLearner((state) => state.mastery);

  return (
    <div>
      <p className="text-sm font-medium text-accent">Lessons 1–5</p>
      <h1 className="mt-2 text-4xl text-ink">Twenty-five verbs</h1>
      <p className="mt-3 max-w-xl text-muted">
        Present tense, plus the “I” form of the past and the future, and one sentence you can steal.
        Three dots means the verb has held up in drills.
      </p>

      <details className="mt-6 rounded-lg border border-line bg-card p-4">
        <summary className="cursor-pointer text-sm font-medium">How to read the pronunciation</summary>
        <ul className="mt-3 grid gap-2 text-sm text-muted">
          {pronunciationKey.map((row) => (
            <li key={row.mark}>
              <span className="font-medium text-ink">{row.mark}</span>
              <span> — {row.soundsLike}</span>
            </li>
          ))}
        </ul>
      </details>

      <div className="mt-8 grid gap-8">
        {lessons.map((lesson) => {
          const list = verbsInLesson(lesson.id);
          const steady = list.filter((verb) => (mastery[verb.id] ?? 0) >= 3).length;
          return (
            <section key={lesson.id}>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-accent">Lesson {lesson.id}</p>
                  <h2 className="mt-1 text-2xl text-ink">{lesson.title}</h2>
                  <p className="mt-2 max-w-xl text-sm text-muted">{lessonBlurb[lesson.id]}</p>
                </div>
                <Link
                  to="/practice"
                  search={{ lesson: lesson.id, verb: "", review: false }}
                  className={buttonVariants({ variant: "secondary" })}
                >
                  Drill this lesson
                </Link>
              </div>
              <p className="mt-3 text-xs tabular-nums text-muted">
                {hydrated ? `${steady}/${list.length} steady` : "Progress loads on this device"}
              </p>
              <ul className="mt-3 grid gap-2">
                {list.map((verb) => (
                  <li key={verb.id}>
                    <Link
                      to="/verbs/$verbId"
                      params={{ verbId: verb.id }}
                      className="flex items-center justify-between gap-3 rounded-lg border border-line bg-card px-4 py-3 transition-colors duration-[var(--motion-quick)] hover:bg-paper-deep"
                    >
                      <span>
                        <span className="font-display text-xl">{verb.infinitive}</span>
                        <span className="mt-0.5 block text-sm text-muted">{verb.meaning}</span>
                      </span>
                      <span className="flex items-center gap-3">
                        <span className="hidden text-sm text-muted sm:inline">{verb.pronunciation}</span>
                        <MasteryDots value={hydrated ? (mastery[verb.id] ?? 0) : 0} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

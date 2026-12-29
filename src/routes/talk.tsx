import { createFileRoute, Link } from "@tanstack/react-router";
import { dialogues } from "@/data/dialogues";
import { useHydrated, useLearner } from "@/lib/progress";

export const Route = createFileRoute("/talk")({ component: TalkPage });

function TalkPage() {
  const hydrated = useHydrated();
  const doneTalks = useLearner((state) => state.doneTalks);

  return (
    <div>
      <p className="text-sm font-medium text-accent">Listen, then check</p>
      <h1 className="mt-2 text-4xl text-ink">Six short conversations</h1>
      <p className="mt-3 max-w-xl text-muted">
        Read them with the English on, play each line, then answer one question. Grammar tables live
        one step away if a word stalls you.
      </p>
      <Link to="/grammar" className="mt-3 inline-block text-sm font-medium text-accent">
        Open grammar tables
      </Link>
      <ul className="mt-6 grid gap-3">
        {dialogues.map((dialogue, index) => {
          const done = hydrated && doneTalks[dialogue.id];
          return (
            <li key={dialogue.id}>
              <Link
                to="/talk/$dialogueId"
                params={{ dialogueId: dialogue.id }}
                className="block rounded-xl border border-line bg-card p-5 transition-colors duration-[var(--motion-quick)] hover:bg-paper-deep"
              >
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-xs font-medium text-accent">
                    {String(index + 1).padStart(2, "0")} · {dialogue.place}
                  </p>
                  <p className="text-xs text-muted">{done ? "Done" : dialogue.level}</p>
                </div>
                <h2 className="mt-2 text-2xl">{dialogue.title}</h2>
                <p className="mt-2 text-sm text-muted">{dialogue.blurb}</p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

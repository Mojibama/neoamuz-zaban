import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { dialogueById } from "@/data/dialogues";
import { ChoiceList } from "@/components/choices";
import { ListenButton } from "@/components/listen";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { useProgress } from "@/lib/progress";
import { speak, speakSequence } from "@/lib/speech";

export const Route = createFileRoute("/talk_/$dialogueId")({ component: DialoguePage });

function DialoguePage() {
  const { dialogueId } = Route.useParams();
  const dialogue = dialogueById.get(dialogueId);
  const completeTalk = useProgress((state) => state.completeTalk);
  const [hideEnglish, setHideEnglish] = useState(false);
  const [playing, setPlaying] = useState(-1);
  const [picked, setPicked] = useState<number | null>(null);
  const stopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => stopRef.current?.();
  }, []);

  if (!dialogue) {
    return (
      <div>
        <h1 className="text-3xl">That conversation isn’t here.</h1>
        <Button asChild className="mt-4" variant="secondary">
          <Link to="/talk">Back to conversations</Link>
        </Button>
      </div>
    );
  }

  const correct = picked === dialogue.question.answer;

  return (
    <div>
      <Link to="/talk" className="inline-flex items-center gap-2 text-sm font-medium text-muted hover:text-ink">
        <ArrowLeft className="size-4" aria-hidden="true" />
        Conversations
      </Link>
      <p className="mt-4 text-sm font-medium text-accent">
        {dialogue.place} · {dialogue.level}
      </p>
      <h1 className="mt-2 text-4xl">{dialogue.title}</h1>
      <p className="mt-3 text-muted">{dialogue.blurb}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          variant="secondary"
          onClick={() => {
            if (playing >= 0) {
              stopRef.current?.();
              stopRef.current = null;
              setPlaying(-1);
              return;
            }
            stopRef.current = speakSequence(
              dialogue.lines.map((line) => line.target),
              setPlaying,
            );
          }}
        >
          {playing >= 0 ? "Stop" : "Play all"}
        </Button>
        <Button variant="ghost" onClick={() => setHideEnglish((value) => !value)}>
          {hideEnglish ? "Show English" : "Hide English"}
        </Button>
      </div>

      <ol className="mt-6 grid gap-3">
        {dialogue.lines.map((line, index) => {
          const mine = line.speaker === "B";
          return (
            <li key={`${line.target}-${index}`} className={cn("flex", mine ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[34rem] rounded-xl border px-4 py-3",
                  playing === index ? "border-accent bg-accent-soft" : "border-line bg-card",
                )}
              >
                <p className="text-xs font-medium text-muted">{line.name}</p>
                <p className="mt-1 text-base">{line.target}</p>
                <p className="mt-1 text-sm text-muted">{line.pron}</p>
                {hideEnglish ? null : <p className="mt-2 text-sm">{line.base}</p>}
                <button
                  type="button"
                  className="mt-2 text-sm font-medium text-accent"
                  onClick={() => {
                    stopRef.current?.();
                    stopRef.current = null;
                    setPlaying(-1);
                    speak(line.target);
                  }}
                >
                  Hear this line
                </button>
              </div>
            </li>
          );
        })}
      </ol>

      <section className="mt-8 rounded-xl border border-line bg-card p-5">
        <h2 className="text-2xl">One question</h2>
        <p className="mt-2">{dialogue.question.prompt}</p>
        <div className="mt-4">
          <ChoiceList
            choices={dialogue.question.choices}
            picked={picked}
            answer={dialogue.question.answer}
            onPick={(choice) => {
              setPicked(choice);
              if (choice === dialogue.question.answer) completeTalk(dialogue.id);
            }}
          />
        </div>
        {picked !== null ? (
          <p className="mt-4 text-sm text-muted">{correct ? "That’s the one." : "Look back at the lines and try the idea again later."}</p>
        ) : null}
      </section>

      <div className="mt-4">
        <ListenButton text={dialogue.lines.map((line) => line.target).join(". ")} label="Hear it in one go" />
      </div>
    </div>
  );
}

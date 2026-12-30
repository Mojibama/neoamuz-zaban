import { PracticeWithAI } from "@/components/practice-with-ai";
import { levels, usePath } from "@/lib/learning";
import { Check, Languages, Plus, Square, Volume2 } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { config } from "@/config/language-pair";
import { t } from "@/lib/i18n";
import type { PathUnit } from "@/data/course/path";
import { cn } from "@/lib/cn";
import { useProgress, useLearner } from "@/lib/progress";
import { speak, speakSequence, stopSpeaking } from "@/lib/speech";

export function Words({ words }: { words: PathUnit["words"] }) {
  const cards = useLearner((s) => s.leitnerCards);
  const add = useProgress((s) => s.addLeitnerCard);
  const saved = new Set(cards.map((c) => c.target));
  const missing = words.filter(([fr]) => !saved.has(fr));

  return (
    <>
      <ul className="mt-4 grid gap-2">
        {words.map(([target, base]) => (
          <li key={target} className="flex items-center gap-3 rounded-xl bg-card px-4 py-3 shadow-card">
            <button type="button" onClick={() => speak(target)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
              <Volume2 className="size-5 shrink-0 text-accent" />
              <span>
                <span lang={config.target.code} className="block font-display text-xl">{target}</span>
                <span className="block text-base text-muted">{base}</span>
              </span>
            </button>
            <Button variant="secondary" disabled={saved.has(target)} onClick={() => add({ target, base })}>
              {saved.has(target) ? <Check className="size-4" /> : <Plus className="size-4" />}
              {t("Leitner")}
            </Button>
          </li>
        ))}
      </ul>
      <Button variant="secondary" className="mt-3 w-full" disabled={!missing.length} onClick={() => missing.forEach(([target, base]) => add({ target, base }))}>
        {missing.length ? t("Add all to Leitner") : t("All in Leitner")}
      </Button>
    </>
  );
}

function usePlayer(lines: string[]) {
  const [playing, setPlaying] = useState(-1);
  const stop = useRef<(() => void) | null>(null);
  useEffect(
    () => () => {
      stop.current?.();
      stopSpeaking();
    },
    [],
  );
  const button = (
    <Button
      variant="secondary"
      className="mt-4 w-full"
      onClick={() => {
        if (playing >= 0) {
          stop.current?.();
          setPlaying(-1);
        } else stop.current = speakSequence(lines, setPlaying);
      }}
    >
      {playing >= 0 ? <Square className="size-4" /> : <Volume2 className="size-4" />}
      {playing >= 0 ? t("Stop") : t("Listen to all")}
    </Button>
  );
  return { playing, button };
}

/** ChatGPT practice for a dialogue or reading in the A1 course. */
function Practice({ title, lines, prompt, activity }: { title: string; lines: string[]; prompt?: string; activity: "conversation" | "review" }) {
  const profile = useProgress((s) => s.profile);
  const record = useProgress((s) => s.recordConversation);
  const { path } = usePath();
  if (!path) return null;
  return (
    <PracticeWithAI
      activity={activity}
      onOpen={(a) => record(title, a)}
      context={() => ({ source: path.source, target: path.target, ...levels(path, profile), level: "A1", lessonTitle: title, examples: lines, instructions: prompt || undefined })}
    />
  );
}

export function Talk({ talk }: { talk: PathUnit["talks"][number] }) {
  const { playing, button } = usePlayer(talk.lines.map((l) => l.target));
  return (
    <>
      <h2 lang={config.target.code} className="mt-4 text-2xl">{talk.title}</h2>
      {button}
      <ul className="mt-3 grid gap-2">
        {talk.lines.map((line, i) => (
          <li key={i} className={cn("flex", line.speaker === "B" && "justify-end")}>
            <button
              type="button"
              onClick={() => speak(line.target)}
              className={cn(
                "max-w-[85%] rounded-2xl px-4 py-3 text-left shadow-card",
                line.speaker === "B" ? "bg-accent-soft" : "bg-card",
                playing === i && "ring-2 ring-accent",
              )}
            >
              <span lang={config.target.code} className="block text-lg font-medium">{line.target}</span>
              <span className="block text-base text-muted">{line.base}</span>
            </button>
          </li>
        ))}
      </ul>
      <Practice activity="conversation" title={talk.title} lines={talk.lines.map((l) => l.target)} prompt={talk.prompt} />
    </>
  );
}

export function Reading({ reading }: { reading: PathUnit["readings"][number] }) {
  const { playing, button } = usePlayer(reading.paragraphs.map((p) => p.target));
  const [open, setOpen] = useState<number[]>([]);
  return (
    <>
      <h2 lang={config.target.code} className="mt-4 text-2xl">{reading.title}</h2>
      {button}
      <article className="mt-3 grid gap-4 rounded-2xl bg-card p-5 shadow-card">
        {reading.paragraphs.map((p, i) => {
          const shown = open.includes(i);
          return (
            <div key={i}>
              <p className={cn("rounded-lg text-lg leading-9 transition-colors", playing === i && "bg-accent-soft")}>
                <span lang={config.target.code}>{p.target}</span>{" "}
                <button
                  type="button"
                  onClick={() => setOpen(shown ? open.filter((x) => x !== i) : [...open, i])}
                  aria-label={t("Show translation")}
                  aria-expanded={shown}
                  className={cn(
                    "inline-flex size-9 items-center justify-center rounded-full align-middle transition-transform active:scale-90",
                    shown ? "bg-accent text-white" : "bg-accent-soft text-accent",
                  )}
                >
                  <Languages className="size-5" />
                </button>
              </p>
              {shown ? <p className="rise mt-2 rounded-xl bg-paper-deep px-4 py-3 text-base leading-7 text-muted">{p.base}</p> : null}
            </div>
          );
        })}
      </article>
      <Practice activity="review" title={reading.title} lines={reading.paragraphs.map((p) => p.target)} prompt={reading.prompt} />
    </>
  );
}

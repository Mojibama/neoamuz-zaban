import { Volume2 } from "lucide-react";
import { useState } from "react";
import { ChoiceList } from "@/components/choices";
import { Lang } from "@/components/engine/text";
import { PracticeWithAI } from "@/components/practice-with-ai";
import { Button } from "@/components/ui/button";
import type { LearningPath } from "@/core/content";
import type { Exercise } from "@/core/content/schema";
import { language } from "@/core/languages/registry";
import { checkAnswer, joinTiles, tiles, type Answer, type Result } from "@/core/engine/check";
import type { AiContext } from "@/lib/ai/prompt";
import { cn } from "@/lib/cn";
import { t } from "@/lib/i18n";
import { canSpeak, speak } from "@/lib/speech";

const shuffle = <T,>(items: T[]) => [...items].sort(() => Math.random() - 0.5);
const TILE = "min-h-11 rounded-xl border-2 border-b-4 border-line bg-card px-4 py-2 text-lg";

type Props = {
  exercise: Exercise;
  path: LearningPath;
  context: () => AiContext;
  /** Called once, when the learner has answered or finished an open task. */
  onDone: (result: Result) => void;
  onConversation?: (activity: string) => void;
};

/** One exercise of any type, with its feedback. */
export function ExerciseCard({ exercise, path, context, onDone, onConversation }: Props) {
  const [result, setResult] = useState<Result | null>(null);
  const answer = (value: Answer) => {
    if (result) return;
    const next = checkAnswer(exercise, value, path.target);
    setResult(next);
    onDone(next);
  };
  const open = exercise.type === "speaking" || exercise.type === "conversation";

  return (
    <div>
      <Lang code={path.source} className="text-sm font-semibold text-muted">{exercise.prompt}</Lang>
      <div className="mt-3">
        <Body exercise={exercise} path={path} locked={Boolean(result)} onAnswer={answer} />
      </div>
      {exercise.hint && !result ? (
        <details className="mt-3 text-sm text-muted">
          <summary className="cursor-pointer font-semibold text-accent">{t("Hint")}</summary>
          <Lang code={path.source}>{exercise.hint}</Lang>
        </details>
      ) : null}
      {open ? (
        <>
          {exercise.type === "speaking" ? <p className="mt-3 text-sm text-muted">{t("The app does not judge pronunciation. Say it aloud and compare with the audio.")}</p> : null}
          <PracticeWithAI
            activity={exercise.type === "speaking" ? "speaking" : "roleplay"}
            context={() => ({ ...context(), scenario: exercise.type === "conversation" ? exercise.scenario : exercise.type === "speaking" ? exercise.cue : undefined })}
            onOpen={onConversation}
          />
          {!result ? <Button size="lg" className="mt-3 w-full" onClick={() => answer("")}>{t("Done")}</Button> : null}
        </>
      ) : null}
      {result && result.correct !== null ? (
        <div role="status" className={cn("mt-4 rounded-2xl p-4", result.correct ? "rise bg-ok-soft text-ok" : "shake bg-danger-soft text-danger")}>
          <p className="font-bold">{result.correct ? t("Correct!") : t("Not quite")}</p>
          {!result.correct && result.expected ? <Lang code={path.target} className="mt-1">{result.expected}</Lang> : null}
          {result.feedback ? <Lang code={path.source} className="mt-1">{result.feedback}</Lang> : null}
        </div>
      ) : null}
    </div>
  );
}

function Body({ exercise: e, path, locked, onAnswer }: { exercise: Exercise; path: LearningPath; locked: boolean; onAnswer: (a: Answer) => void }) {
  switch (e.type) {
    case "multiple_choice":
      return (
        <>
          <Lang code={path.target} className="mb-4 text-2xl font-medium">{e.question}</Lang>
          <Choices items={e.choices} answer={e.answer} onPick={onAnswer} />
        </>
      );
    case "reading":
      return (
        <>
          <Lang code={path.target} className="rounded-2xl bg-card p-4 text-lg leading-8 shadow-card">{e.passage}</Lang>
          <Lang code={path.target} className="my-4 text-xl font-medium">{e.question}</Lang>
          <Choices items={e.choices} answer={e.answer} onPick={onAnswer} />
        </>
      );
    case "listening":
      return (
        <>
          {canSpeak() ? (
            <button type="button" onClick={() => speak(e.audioText, path.target)} aria-label={t("Play")} className="mx-auto mb-4 flex size-24 items-center justify-center rounded-3xl border-b-[6px] border-black/20 bg-accent text-white active:scale-95">
              <Volume2 className="size-10" />
            </button>
          ) : (
            <>
              <p className="text-sm text-danger">{t("This device cannot play speech, so the text is shown.")}</p>
              <Lang code={path.target} className="my-2 text-xl">{e.audioText}</Lang>
            </>
          )}
          {e.question ? <Lang code={path.target} className="mb-3 text-xl">{e.question}</Lang> : null}
          <Choices items={e.choices} answer={e.answer} onPick={onAnswer} />
        </>
      );
    case "fill_blank":
      return <Typed shown={e.sentence} shownCode={path.target} code={path.target} locked={locked} onAnswer={onAnswer} />;
    case "translate":
      return <Typed shown={e.meaning} shownCode={path.source} code={path.target} locked={locked} onAnswer={onAnswer} />;
    case "transform":
      return <Typed shown={e.original} shownCode={path.target} code={path.target} locked={locked} onAnswer={onAnswer} />;
    case "error_correction":
      return <Typed shown={e.incorrect} shownCode={path.target} code={path.target} locked={locked} onAnswer={onAnswer} />;
    case "build_sentence":
      return <Build exercise={e} path={path} locked={locked} onAnswer={onAnswer} />;
    case "matching":
      return <Matching pairs={e.pairs} path={path} locked={locked} onAnswer={onAnswer} />;
    case "speaking":
      return (
        <>
          <Lang code={path.source} className="text-xl">{e.cue}</Lang>
          {e.model ? (
            <button type="button" onClick={() => speak(e.model!, path.target)} className="mt-3 flex items-center gap-2 font-semibold text-accent">
              <Volume2 className="size-5" />
              <Lang code={path.target}>{e.model}</Lang>
            </button>
          ) : null}
        </>
      );
    case "conversation":
      return (
        <>
          <Lang code={path.source} className="text-xl">{e.scenario}</Lang>
          {e.opening ? <Lang code={path.target} className="mt-3 rounded-2xl bg-card p-4 text-lg shadow-card">{e.opening}</Lang> : null}
        </>
      );
  }
}

function Choices({ items, answer, onPick }: { items: string[]; answer: number; onPick: (i: number) => void }) {
  // Shown in a random order; answers are reported by their place in the file.
  const [order] = useState(() => shuffle(items.map((_, i) => i)));
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <ChoiceList
      choices={order.map((i) => items[i]!)}
      picked={picked}
      answer={order.indexOf(answer)}
      onPick={(i) => {
        setPicked(i);
        onPick(order[i]!);
      }}
    />
  );
}

function Typed({ shown, shownCode, code, locked, onAnswer }: { shown: string; shownCode: string; code: string; locked: boolean; onAnswer: (a: Answer) => void }) {
  const [value, setValue] = useState("");
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (value.trim()) onAnswer(value);
      }}
    >
      <Lang code={shownCode} className="mb-3 text-xl font-medium">{shown}</Lang>
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        disabled={locked}
        lang={code}
        dir={language(code).dir}
        aria-label={t("Your answer")}
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
        className="h-12 w-full rounded-xl border-2 border-line bg-card px-4 text-lg focus-visible:outline-2 focus-visible:outline-accent"
      />
      {!locked ? <Button type="submit" size="lg" className="mt-3 w-full" disabled={!value.trim()}>{t("Check")}</Button> : null}
    </form>
  );
}

function Build({ exercise, path, locked, onAnswer }: { exercise: Extract<Exercise, { type: "build_sentence" }>; path: LearningPath; locked: boolean; onAnswer: (a: Answer) => void }) {
  const [words] = useState(() => shuffle([...tiles(exercise.answer, path.target), ...exercise.distractors]));
  const [used, setUsed] = useState<number[]>([]);
  const { dir } = language(path.target);
  return (
    <>
      <Lang code={path.source} className="text-xl font-medium">{exercise.meaning}</Lang>
      <div dir={dir} className="mt-4 flex min-h-28 flex-wrap content-start gap-2 border-y-2 border-line py-3">
        {used.map((i) => (
          <button key={i} type="button" dir="auto" disabled={locked} className={TILE} onClick={() => setUsed(used.filter((u) => u !== i))}>{words[i]}</button>
        ))}
      </div>
      <div dir={dir} className="mt-4 flex flex-wrap justify-center gap-2">
        {words.map((word, i) => (
          <button key={i} type="button" dir="auto" disabled={locked || used.includes(i)} className={cn(TILE, used.includes(i) && "bg-line text-transparent")} onClick={() => setUsed([...used, i])}>{word}</button>
        ))}
      </div>
      {!locked ? (
        <Button size="lg" className="mt-4 w-full" disabled={!used.length} onClick={() => onAnswer(joinTiles(used.map((i) => words[i]!), path.target))}>{t("Check")}</Button>
      ) : null}
    </>
  );
}

function Matching({ pairs, path, locked, onAnswer }: { pairs: [string, string][]; path: LearningPath; locked: boolean; onAnswer: (a: Answer) => void }) {
  const [right] = useState(() => shuffle(pairs.map((p) => p[1])));
  const [chosen, setChosen] = useState<Record<string, string>>({});
  const [left, setLeft] = useState<string | null>(null);
  const taken = Object.values(chosen);
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="grid content-start gap-3" lang={path.target} dir={language(path.target).dir}>
        {pairs.map(([a]) => (
          <button key={a} type="button" disabled={locked} aria-pressed={left === a} className={cn(TILE, "text-base", left === a && "border-accent bg-accent-soft", chosen[a] && "opacity-60")} onClick={() => setLeft(a)}>{a}</button>
        ))}
      </div>
      <div className="grid content-start gap-3" lang={path.source} dir={language(path.source).dir}>
        {right.map((b) => (
          <button
            key={b}
            type="button"
            disabled={locked || taken.includes(b)}
            className={cn(TILE, "text-base", taken.includes(b) && "border-accent opacity-60")}
            onClick={() => {
              if (!left) return;
              const next = { ...chosen, [left]: b };
              setChosen(next);
              setLeft(null);
              if (Object.keys(next).length === pairs.length) onAnswer(Object.entries(next));
            }}
          >
            {b}
          </button>
        ))}
      </div>
    </div>
  );
}

import { Volume2 } from "lucide-react";
import { useEffect, useState } from "react";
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
import { voiceAvailable } from "@/lib/speech-engine";

const shuffle = <T,>(items: T[]) => [...items].sort(() => Math.random() - 0.5);
const TILE = "min-h-12 rounded-2xl border-2 border-b-4 border-[#e5e1d7] bg-white px-4 py-2.5 text-lg font-semibold shadow-sm transition-colors hover:border-accent/40";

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
    <div className="rounded-3xl border border-[#eee8dc] bg-[#fffefa] p-4 shadow-[0_3px_0_#eee8dc,0_10px_28px_rgba(20,33,61,0.05)] sm:p-6">
      <div className="mb-4 inline-flex rounded-full bg-[#fff0e5] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#d96520]">
        {t("Question")}
      </div>
      <Lang code={path.source} className="block text-xl font-bold leading-snug text-ink sm:text-2xl">{exercise.prompt}</Lang>
      <div className="mt-5">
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
        <div role="status" className={cn("rise mt-5 rounded-3xl border p-5", result.correct ? "border-[#b8e4d0] bg-ok-soft text-ok" : "shake border-[#f1c8c3] bg-danger-soft text-danger")}>
          <div className="flex items-center gap-3">
            <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-full text-2xl font-bold text-white", result.correct ? "bg-ok" : "bg-danger")}>{result.correct ? "✓" : "×"}</span>
            <p className="text-xl font-bold">{result.correct ? t("Good work") : t("Not quite")}</p>
          </div>
          {!result.correct && result.expected ? <Lang code={path.target} className="mt-1">{result.expected}</Lang> : null}
          {result.feedback ? <Lang code={path.source} className="mt-1">{result.feedback}</Lang> : null}
        </div>
      ) : null}
    </div>
  );
}

function Body({ exercise: e, path, locked, onAnswer }: { exercise: Exercise; path: LearningPath; locked: boolean; onAnswer: (a: Answer) => void }) {
  const [voiceReady, setVoiceReady] = useState<boolean | null>(null);
  useEffect(() => {
    let live = true;
    setVoiceReady(null);
    if (e.type !== "listening") return () => { live = false; };
    void voiceAvailable(language(path.target).ttsLang).then((available) => {
      if (live) setVoiceReady(available);
    });
    return () => { live = false; };
  }, [e.type, path.target]);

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
          <Lang code={path.target} className="rounded-2xl border-2 border-[#e9e4d9] bg-white p-5 text-lg leading-8 shadow-sm">{e.passage}</Lang>
          <Lang code={path.target} className="my-4 text-xl font-medium">{e.question}</Lang>
          <Choices items={e.choices} answer={e.answer} onPick={onAnswer} />
        </>
      );
    case "listening":
      return (
        <>
          {canSpeak() && voiceReady === true ? (
            <button type="button" onClick={() => speak(e.audioText, path.target)} aria-label={t("Play")} className="mx-auto mb-5 flex size-[4.5rem] items-center justify-center rounded-2xl border-b-4 border-[#c95012] bg-[#ed6a1a] text-white shadow-sm transition-transform active:scale-95">
              <Volume2 className="size-10" />
            </button>
          ) : (
            <>
              <p className="text-sm text-muted">{t(voiceReady === false ? "No {language} voice was found on this device." : "Speech is being checked; the text is available below.", { language: language(path.target).englishName })}</p>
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
        className="h-14 w-full rounded-2xl border-2 border-[#e5e1d7] bg-white px-5 text-lg shadow-sm placeholder:text-muted/60 focus:border-accent focus-visible:outline-2 focus-visible:outline-accent"
      />
      {!locked ? <Button type="submit" size="lg" className="mt-3 w-full rounded-2xl border-0 bg-[#ed6a1a] text-white hover:bg-[#d85b12]" disabled={!value.trim()}>{t("Check")}</Button> : null}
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
      <div dir={dir} className="mt-4 flex min-h-32 flex-wrap content-start gap-2 rounded-2xl border-2 border-dashed border-[#ddd7ca] bg-[#fbf9f2] p-4">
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
        <Button size="lg" className="mt-4 w-full rounded-2xl border-0 bg-[#ed6a1a] text-white hover:bg-[#d85b12]" disabled={!used.length} onClick={() => onAnswer(joinTiles(used.map((i) => words[i]!), path.target))}>{t("Check")}</Button>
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

import { createFileRoute, Link } from "@tanstack/react-router";
import { Trophy, Volume2, X } from "lucide-react";
import { useState, type CSSProperties } from "react";
import { ChoiceList } from "@/components/choices";
import { Reading, Talk, Words } from "@/components/path-story";
import { Rich } from "@/components/rich";
import { Topic } from "@/components/topic";
import { Button } from "@/components/ui/button";
import { config } from "@/config/language-pair";
import { PASS } from "@/data/course";
import { isCard, nodeExercises, nodes, shuffle, tokens, units, type Exercise, type PathNode } from "@/data/course/path";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { useHydrated, useProgress } from "@/lib/progress";
import { speak } from "@/lib/speech";

export const Route = createFileRoute("/path_/$nodeId")({ component: NodeRoute });

function NodeRoute() {
  const { nodeId } = Route.useParams();
  const hydrated = useHydrated();
  const at = nodes.findIndex((n) => n.id === nodeId);
  const node = nodes[at];
  if (!hydrated) return null;
  if (!node) return <Link to="/classic">← {t("Roadmap")}</Link>;
  return <Session key={node.id} node={node} next={nodes[at + 1]} />;
}

function Session({ node, next }: { node: PathNode; next?: PathNode }) {
  const finish = useProgress((s) => s.finishStep);
  const [queue, setQueue] = useState<Exercise[]>(() => nodeExercises(node));
  const [total, setTotal] = useState(() => queue.length);
  // Teaching cards move the progress bar but are not scored.
  const [graded, setGraded] = useState(() => queue.filter((e) => !isCard(e)).length);
  const [index, setIndex] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [result, setResult] = useState<boolean | null>(null);
  const [grammar, setGrammar] = useState(false);
  const item = queue[index];
  const answered = index + (result === null ? 0 : 1);
  // Missed exercises come back at the end, except in a checkpoint.
  const repeats = node.kind !== "check";
  const solved = repeats ? answered - mistakes : answered;
  const score = graded ? Math.max(0, Math.round(((graded - mistakes) / graded) * 100)) : 100;
  const passed = repeats || score >= PASS;

  function answer(ok: boolean) {
    if (result !== null || !item) return;
    setResult(ok);
    if (!ok) {
      setMistakes((m) => m + 1);
      if (repeats) setQueue((q) => [...q, item]);
    }
  }

  function forward() {
    if (index + 1 >= queue.length && passed) finish(node.id, score);
    setIndex(index + 1);
    setResult(null);
    window.scrollTo(0, 0);
  }

  function restart() {
    const list = nodeExercises(node);
    setQueue(list);
    setTotal(list.length);
    setGraded(list.filter((e) => !isCard(e)).length);
    setIndex(0);
    setMistakes(0);
    setResult(null);
  }

  const header = (
    <div className="flex items-center gap-3">
      <Link to="/classic" aria-label={t("Close")} className="text-muted">
        <X className="size-6" />
      </Link>
      <div className="h-3 flex-1 overflow-hidden rounded-full bg-accent/15">
        <div className="bar h-full rounded-full bg-ok" style={{ width: `${(Math.max(0, solved) / total) * 100}%` }} />
      </div>
    </div>
  );

  if (grammar && node.topics) {
    return (
      <div>
        {header}
        {node.topics.map((topic) => (
          <Topic key={topic.id} topic={topic} />
        ))}
        <Button size="lg" className="mt-5 w-full" onClick={() => setGrammar(false)}>
          {t("Back to practice")}
        </Button>
      </div>
    );
  }

  if (item && (item.kind === "words" || item.kind === "talk" || item.kind === "read")) {
    const unit = units[node.unit]!;
    return (
      <div>
        {header}
        <p lang={config.target.code} className="mt-5 text-base font-medium text-accent">{unit.title}</p>
        <h1 lang={config.target.code} className="text-3xl">
          {node.title}
          {item.kind === "words" ? "" : ` ${item.index + 1}/${queue.length}`}
        </h1>
        <div key={index} className="slide-in">
          {item.kind === "words" ? <Words words={unit.words} /> : null}
          {item.kind === "talk" ? <Talk talk={unit.talks[item.index]!} /> : null}
          {item.kind === "read" ? <Reading reading={unit.readings[item.index]!} /> : null}
        </div>
        <Button size="lg" className="mt-5 w-full" onClick={forward}>
          {t("Continue")}
        </Button>
      </div>
    );
  }

  if (!item) {
    return (
      <div className="stagger relative mt-10 rounded-3xl bg-card p-6 text-center shadow-card">
        {passed ? <Confetti /> : null}
        {passed ? (
          <span className="mx-auto mb-3 flex size-24 items-center justify-center rounded-full border-b-8 border-black/20 bg-ok text-white">
            <Trophy className="pop size-12" />
          </span>
        ) : null}
        {graded ? <p className="font-display text-5xl">{score}%</p> : null}
        <p className="mt-2 text-lg font-semibold">{passed ? t("Step complete!") : t("{n}% needed to pass", { n: PASS })}</p>
        {graded ? (
          <p className="mt-1 text-sm text-muted">
            {t("Mistakes: {n}", { n: mistakes })}
          </p>
        ) : null}
        <div className="mt-5 grid gap-3">
          {passed && next ? (
            <Button asChild size="lg">
              <Link to="/path/$nodeId" params={{ nodeId: next.id }}>
                {t("Next: {title}", { title: next.title })}
              </Link>
            </Button>
          ) : null}
          {passed ? (
            <Button asChild variant="secondary" size="lg">
              <Link to="/classic">{t("Back to roadmap")}</Link>
            </Button>
          ) : (
            <Button size="lg" onClick={restart}>
              {t("Try again")}
            </Button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      {header}
      <div key={index} className="slide-in mt-6">
        <ExerciseView item={item} result={result} onAnswer={answer} />
      </div>
      {result !== null ? (
        <div className={cn("mt-5 rounded-2xl p-4", result ? "rise bg-ok-soft text-ok" : "shake bg-danger-soft text-danger")}>
          <p className="font-bold">{result ? t("Correct!") : t("Not quite")}</p>
          {!result && item.kind === "build" ? <p className="mt-1">{item.target}</p> : null}
          {!result && item.kind === "listen" ? <p className="mt-1">{`${item.target} = ${item.answer}`}</p> : null}
          <Button size="lg" variant={result ? "success" : "danger"} className="mt-3 w-full" onClick={forward}>
            {t("Continue")}
          </Button>
        </div>
      ) : null}
      {node.topics && result === null ? (
        <button type="button" onClick={() => setGrammar(true)} className="mt-6 w-full text-sm font-semibold text-accent">
          {t("Show the grammar")}
        </button>
      ) : null}
    </div>
  );
}

/** A short burst of paper pieces when a step is completed. */
function Confetti() {
  const colors = ["#2450d8", "#8f3aa8", "#08637a", "#5b32bd", "#127a53", "#1763c4"];
  return (
    <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-16">
      {Array.from({ length: 28 }, (_, i) => {
        const angle = (i / 28) * Math.PI * 2;
        const far = 90 + (i % 4) * 28;
        const style = {
          background: colors[i % colors.length],
          "--x": `${Math.round(Math.cos(angle) * far)}px`,
          "--y": `${Math.round(Math.sin(angle) * far)}px`,
        } as CSSProperties;
        return <i key={i} className="confetti" style={style} />;
      })}
    </span>
  );
}

function ExerciseView({ item, result, onAnswer }: { item: Exercise; result: boolean | null; onAnswer: (ok: boolean) => void }) {
  if (isCard(item)) return null;
  if (item.kind === "match") return <Match pairs={item.pairs} done={result !== null} onAnswer={onAnswer} />;
  if (item.kind === "build") return <Build item={item} locked={result !== null} onAnswer={onAnswer} />;
  if (item.kind === "listen") return <Listen item={item} onAnswer={onAnswer} />;
  return <Choice item={item} onAnswer={onAnswer} />;
}

function Choice({ item, onAnswer }: { item: Extract<Exercise, { kind: "choice" }>; onAnswer: (ok: boolean) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <>
      <p className="text-sm font-semibold text-muted">{t("Choose the answer")}</p>
      <p className="mb-4 mt-2 text-2xl font-medium leading-10">
        <Rich text={item.q.q} />
      </p>
      <ChoiceList
        choices={item.q.choices}
        picked={picked}
        answer={item.q.answer}
        onPick={(i) => {
          setPicked(i);
          onAnswer(i === item.q.answer);
        }}
      />
    </>
  );
}

function Listen({ item, onAnswer }: { item: Extract<Exercise, { kind: "listen" }>; onAnswer: (ok: boolean) => void }) {
  const [picked, setPicked] = useState<number | null>(null);
  const answer = item.choices.indexOf(item.answer);
  return (
    <>
      <p className="text-sm font-semibold text-muted">{t("Listen and choose the meaning")}</p>
      <button
        type="button"
        onClick={() => speak(item.target)}
        aria-label={t("Play")}
        className="mx-auto my-6 flex size-24 items-center justify-center rounded-3xl border-b-[6px] border-black/20 bg-accent text-white active:scale-95"
      >
        <Volume2 className="size-10" />
      </button>
      <ChoiceList
        choices={item.choices}
        picked={picked}
        answer={answer}
        onPick={(i) => {
          setPicked(i);
          onAnswer(i === answer);
        }}
      />
    </>
  );
}

const TILE = "min-h-11 rounded-xl border-2 border-b-4 border-line bg-card px-4 py-2 text-lg";

function Build({ item, locked, onAnswer }: { item: Extract<Exercise, { kind: "build" }>; locked: boolean; onAnswer: (ok: boolean) => void }) {
  const [used, setUsed] = useState<number[]>([]);
  return (
    <>
      <p className="text-sm font-semibold text-muted">{t("Write this in {target}", { target: config.target.name })}</p>
      <p className="mt-2 text-xl font-medium">{item.base}</p>
      <div className="mt-4 flex min-h-28 flex-wrap content-start gap-2 border-y-2 border-line py-3">
        {used.map((i) => (
          <button key={i} type="button" disabled={locked} className={TILE} onClick={() => setUsed(used.filter((u) => u !== i))}>
            {item.tiles[i]}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {item.tiles.map((tile, i) => (
          <button
            key={i}
            type="button"
            disabled={locked || used.includes(i)}
            className={cn(TILE, used.includes(i) && "bg-line text-transparent")}
            onClick={() => setUsed([...used, i])}
          >
            {tile}
          </button>
        ))}
      </div>
      {!locked ? (
        <Button
          size="lg"
          className="mt-5 w-full"
          disabled={used.length === 0}
          onClick={() => {
            const ok = used.map((i) => item.tiles[i]).join(" ").toLowerCase() === tokens(item.target).join(" ").toLowerCase();
            speak(item.target);
            onAnswer(ok);
          }}
        >
          {t("Check")}
        </Button>
      ) : null}
    </>
  );
}

/** Tap a French word, then its meaning. A wrong pair just tries again. */
function Match({ pairs, done, onAnswer }: { pairs: [string, string][]; done: boolean; onAnswer: (ok: boolean) => void }) {
  const [right] = useState(() => shuffle(pairs.map((p) => p[1])));
  const [picked, setPicked] = useState<string | null>(null);
  const [matched, setMatched] = useState<string[]>([]);
  const [bad, setBad] = useState("");
  const tile = (active: boolean, gone: boolean, wrong: boolean) =>
    cn(TILE, "text-base", active && "border-accent bg-accent-soft", wrong && "border-danger bg-danger-soft", gone && "pop border-ok bg-ok-soft text-ok opacity-60");
  return (
    <>
      <p className="mb-4 text-sm font-semibold text-muted">{t("Match the pairs")}</p>
      <div className="grid grid-cols-2 gap-3">
        <div className="grid content-start gap-3">
          {pairs.map(([fr]) => (
            <button
              key={fr}
              type="button"
              disabled={done || matched.includes(fr)}
              className={tile(picked === fr, matched.includes(fr), false)}
              onClick={() => {
                speak(fr);
                setPicked(fr);
                setBad("");
              }}
            >
              {fr}
            </button>
          ))}
        </div>
        <div className="grid content-start gap-3">
          {right.map((en) => {
            const fr = pairs.find((p) => p[1] === en)![0];
            return (
              <button
                key={en}
                type="button"
                disabled={done || matched.includes(fr)}
                className={tile(false, matched.includes(fr), bad === en)}
                onClick={() => {
                  if (!picked) return;
                  if (picked !== fr) {
                    setBad(en);
                    return;
                  }
                  const all = [...matched, fr];
                  setMatched(all);
                  setPicked(null);
                  setBad("");
                  if (all.length === pairs.length) onAnswer(true);
                }}
              >
                {en}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}

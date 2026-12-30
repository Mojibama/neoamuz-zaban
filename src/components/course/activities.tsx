import { useEffect, useRef, useState, type FormEvent } from "react";
import { Play, Square } from "lucide-react";
import { RichText } from "@/components/course/rich-text";
import { ListenButton } from "@/components/listen";
import { ChoiceList } from "@/components/choices";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { matchesKey } from "@/core/course/answers";
import type { Activity } from "@/core/course/progress";
import type { Course, Exercise, Section, Unit } from "@/core/course/types";
import { progressRepository } from "@/data/repositories/progress";
import { cn } from "@/lib/cn";
import { t } from "@/lib/i18n";
import { useLearner, useProgress } from "@/lib/progress";
import { canSpeak, speakSequence, stopSpeaking } from "@/lib/speech";

type Props = { course: Course; unit: Unit; section: Section };

export function DoneButton({ unit, section, activity, done }: { unit: Unit; section: Section; activity: Activity; done: boolean }) {
  return done ? (
    <p role="status" className="mt-4 rounded-md bg-ok-soft p-3 text-center font-semibold text-ok">{t("Activity completed")}</p>
  ) : (
    <Button size="lg" className="mt-4 w-full" onClick={() => progressRepository.complete(unit, section, activity)}>{t("Mark as done")}</Button>
  );
}

function Phrases({ course, section, save }: Props & { save?: boolean }) {
  const cards = useLearner((p) => p.leitnerCards);
  const addCard = useProgress((s) => s.addLeitnerCard);
  return (
    <ul className="mt-2 grid gap-2">
      {section.phrases.map((p) => {
        const saved = cards.some((c) => c.target === p.target);
        return (
          <li key={p.id} className="flex flex-wrap items-center gap-2 rounded-md border border-line bg-card p-3">
            <span className="min-w-0 flex-1">
              <span lang={course.target} dir="auto" className="block font-semibold">{p.target}</span>
              {p.source ? <span lang={course.source} dir="auto" className="block text-sm text-muted">{p.source}</span> : null}
            </span>
            <ListenButton text={p.target} code={course.target} />
            {save && p.source ? (
              <Button variant="ghost" size="sm" disabled={saved} onClick={() => addCard({ target: p.target, base: p.source!, level: course.level })}>
                {saved ? `✓ ${t("Leitner")}` : `+ ${t("Leitner")}`}
              </Button>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

function Note({ course, section }: { course: Course; section: Section }) {
  if (!section.note) return null;
  return (
    <Card className="mt-4">
      <h2 className="text-lg">{t("Meaning and use")}</h2>
      <p className="mt-2 text-sm leading-6"><RichText text={section.note} lang={course.target} /></p>
    </Card>
  );
}

function Dialogue({ course, section, hidden }: { course: Course; section: Section; hidden?: boolean }) {
  const [playing, setPlaying] = useState(-1);
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => () => stopSpeaking(), []);
  if (!section.dialogue.length) return null;
  return (
    <Card className="mt-4">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg">{t("Conversation")}</h2>
        <Button
          variant="secondary" size="sm" disabled={!canSpeak()}
          onClick={() => {
            if (playing >= 0) return stop.current?.();
            stop.current = speakSequence(section.dialogue.map((l) => l.text), setPlaying);
          }}
        >
          {playing >= 0 ? <Square className="size-4" /> : <Play className="size-4" />}
          {playing >= 0 ? t("Stop") : t("Play conversation")}
        </Button>
      </div>
      <ol className="mt-3 grid gap-2">
        {section.dialogue.map((line, i) => (
          <li key={line.id} className={cn("flex items-center gap-2 rounded-md p-2", playing === i ? "bg-target-soft" : "bg-paper")}>
            <span className="shrink-0 text-xs font-bold text-muted">{line.speaker}</span>
            <span lang={course.target} dir="auto" className="min-w-0 flex-1">{hidden ? "• • •" : line.text}</span>
            <ListenButton text={line.text} code={course.target} label={t("Play")} />
          </li>
        ))}
      </ol>
    </Card>
  );
}

function Question({ course, unit, section, item, n }: Props & { item: Exercise; n: number }) {
  const saved = useLearner((p) => p.course.answers[item.id]);
  const [given, setGiven] = useState("");
  const [picked, setPicked] = useState<number | null>(null);
  const [shown, setShown] = useState(false);
  const [right, setRight] = useState<boolean | null>(null);
  const answer = (correct: boolean) => {
    setRight(correct);
    progressRepository.answer(unit, section, item.id, correct);
  };
  const reset = () => {
    setGiven("");
    setPicked(null);
    setShown(false);
    setRight(null);
  };
  const touched = picked !== null || shown;
  return (
    <Card className="mt-3">
      <p className="text-sm font-semibold text-muted">
        {n}
        {!touched && saved ? <span className={cn("ms-2", saved.correct ? "text-ok" : "text-danger")}>{saved.correct ? t("Answered correctly before") : t("To practise again")}</span> : null}
      </p>
      <p className="mt-1 font-medium"><RichText text={item.prompt} lang={course.target} /></p>
      {item.type === "choice" ? (
        <div className="mt-3">
          <ChoiceList choices={item.choices} answer={item.correct} picked={picked} onPick={(i) => { setPicked(i); answer(i === item.correct); }} />
        </div>
      ) : (
        <form
          className="mt-3 flex gap-2"
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            if (shown || (item.type === "typed" && !given.trim())) return;
            setShown(true);
            if (item.type === "typed") answer(matchesKey(given, item.answer));
          }}
        >
          {item.type === "typed" ? (
            <input value={given} onChange={(e) => setGiven(e.target.value)} readOnly={shown} dir="auto" autoCapitalize="off" autoCorrect="off" spellCheck={false} aria-label={t("Your answer")} placeholder={t("Your answer")} className="h-11 min-w-0 flex-1 rounded-md border border-line bg-paper px-3" />
          ) : null}
          {!shown ? <Button type="submit" variant="secondary" className={cn(item.type === "open" && "w-full")}>{item.type === "typed" ? t("Check") : t("Show a suggested answer")}</Button> : null}
        </form>
      )}
      {shown ? (
        <div role="status" className={cn("mt-3 rounded-md p-3 text-sm", right === true ? "bg-ok-soft" : right === false ? "bg-danger-soft" : "bg-paper")}>
          {item.type === "typed" ? <p className="font-semibold">{right ? t("Correct!") : t("Not the same as the answer key.")}</p> : null}
          <p>{item.type === "open" ? t("Suggested answer") : t("Answer")}: <span dir="auto" className="font-semibold">{item.answer}</span></p>
          {item.type === "open" && right === null ? (
            <div className="mt-2 flex flex-wrap gap-2">
              <Button size="sm" variant="success" onClick={() => answer(true)}>{t("I could say this")}</Button>
              <Button size="sm" variant="secondary" onClick={() => answer(false)}>{t("I need more practice")}</Button>
            </div>
          ) : null}
          {item.type === "typed" && right === false ? (
            <Button size="sm" variant="secondary" className="mt-2" onClick={() => answer(true)}>{t("My answer was also right")}</Button>
          ) : null}
        </div>
      ) : null}
      {touched ? <Button size="sm" variant="ghost" className="mt-2" onClick={reset}>{t("Try again")}</Button> : null}
    </Card>
  );
}

function Practice(props: Props) {
  const { unit, section } = props;
  const answers = useLearner((p) => p.course.answers);
  const count = section.exercises.filter((e) => answers[e.id]).length;
  const all = count === section.exercises.length;
  useEffect(() => {
    if (!all) return;
    progressRepository.complete(unit, section, "practice");
    progressRepository.endSession(unit, section);
  }, [all]);
  return (
    <div>
      <p className="text-sm text-muted">{t("{done} of {total} answered", { done: count, total: section.exercises.length })}</p>
      {section.exercises.map((item, i) => <Question key={item.id} {...props} item={item} n={i + 1} />)}
      {all ? <p role="status" className="mt-4 rounded-md bg-ok-soft p-3 text-center font-semibold text-ok">{t("Activity completed")}</p> : null}
    </div>
  );
}

function Listen(props: Props & { done: boolean }) {
  const [hidden, setHidden] = useState(false);
  return (
    <div>
      {!canSpeak() ? <p className="rounded-md bg-danger-soft p-3 text-sm text-danger">{t("This device cannot play speech. The text is shown instead.")}</p> : null}
      <Button variant="secondary" size="sm" aria-pressed={hidden} onClick={() => setHidden(!hidden)}>{hidden ? t("Show the text") : t("Hide the text")}</Button>
      <ul className="mt-3 grid gap-2">
        {props.section.phrases.map((p, i) => (
          <li key={p.id} className="flex items-center gap-3 rounded-md border border-line bg-card p-3">
            <span lang={props.course.target} dir="auto" className="min-w-0 flex-1 font-semibold">{hidden ? `${t("Phrase")} ${i + 1}` : p.target}</span>
            <ListenButton text={p.target} code={props.course.target} label={t("Play")} />
          </li>
        ))}
      </ul>
      <Dialogue {...props} hidden={hidden} />
      <DoneButton {...props} activity="listen" />
    </div>
  );
}

function Speak(props: Props & { done: boolean }) {
  const [said, setSaid] = useState<Record<string, boolean>>({});
  return (
    <div>
      <p className="rounded-md bg-paper-deep p-3 text-sm">{t("Listen, then say each phrase aloud. The app does not record or score your pronunciation.")}</p>
      <ul className="mt-3 grid gap-2">
        {props.section.phrases.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center gap-3 rounded-md border border-line bg-card p-3">
            <span lang={props.course.target} dir="auto" className="min-w-0 flex-1 font-semibold">{p.target}</span>
            <ListenButton text={p.target} code={props.course.target} />
            <Button size="sm" variant={said[p.id] ? "success" : "secondary"} aria-pressed={Boolean(said[p.id])} onClick={() => setSaid({ ...said, [p.id]: !said[p.id] })}>{t("I said it")}</Button>
          </li>
        ))}
      </ul>
      <DoneButton {...props} activity="speak" />
    </div>
  );
}

export function ActivityView({ activity, done, ...props }: Props & { activity: Activity; done: boolean }) {
  const { course, section, unit } = props;
  if (activity === "learn")
    return (
      <div>
        {section.goals.length ? (
          <Card>
            <h2 className="text-lg">{t("You will be able to")}</h2>
            <ul className="mt-2 list-disc ps-5 text-sm">{section.goals.map((g) => <li key={g}><RichText text={g} lang={course.target} /></li>)}</ul>
          </Card>
        ) : null}
        <h2 className="mt-4 text-lg">{t("Core language")}</h2>
        <Phrases {...props} save />
        <Note course={course} section={section} />
        {section.criteria.length ? (
          <Card className="mt-4">
            <h2 className="text-lg">{t("Check yourself")}</h2>
            <ul className="mt-2 list-disc ps-5 text-sm">{section.criteria.map((c) => <li key={c}><RichText text={c} lang={course.target} /></li>)}</ul>
          </Card>
        ) : null}
        <DoneButton unit={unit} section={section} activity="learn" done={done} />
      </div>
    );
  if (activity === "compare")
    return (
      <div>
        <Note course={course} section={section} />
        <div className="mt-4 overflow-hidden rounded-lg border border-line bg-card">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th scope="col" className="bg-accent-soft p-3 text-start text-accent">{t("English")}</th>
                <th scope="col" className="bg-target-soft p-3 text-start text-target-strong">{t("French")}</th>
              </tr>
            </thead>
            <tbody>
              {section.phrases.filter((p) => p.source).map((p) => (
                <tr key={p.id} className="border-t border-line">
                  <td lang={course.source} dir="auto" className="p-3 align-top">{p.source}</td>
                  <td lang={course.target} dir="auto" className="p-3 align-top font-semibold">{p.target}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <DoneButton unit={unit} section={section} activity="compare" done={done} />
      </div>
    );
  if (activity === "listen") return <Listen {...props} done={done} />;
  if (activity === "speak") return <Speak {...props} done={done} />;
  if (activity === "practice") return <Practice {...props} />;
  return (
    <div>
      <Card>
        <h2 className="text-lg">{t("Your task")}</h2>
        <p className="mt-2"><RichText text={section.task} lang={course.target} /></p>
        <p className="mt-2 text-sm text-muted">{t("Say it aloud or write it on paper. Nothing is saved or sent.")}</p>
      </Card>
      <Dialogue course={course} section={section} />
      <DoneButton unit={unit} section={section} activity="reallife" done={done} />
    </div>
  );
}

import { useEffect, useRef, useState, type FormEvent } from "react";
import { PracticeWithAI } from "@/components/practice-with-ai";
import { A1LessonStages } from "@/components/course/a1-u01-l01-stages";
import { can } from "@/platform/entitlements";
import { SlideDeck } from "@/components/course/slide-deck";
import { SupplementalBlocks } from "@/components/course/supplemental-content";
import { MarkdownContent } from "@/components/course/markdown-content";
import type { AiActivity, AiContext } from "@/lib/ai/prompt";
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

type Props = { course: Course; unit: Unit; section: Section; onBack?: () => void };

export function DoneButton({ unit, section, activity, done, onBack }: { unit: Unit; section: Section; activity: Activity; done: boolean; onBack?: () => void }) {
  return (
    <Button size="lg" className="mt-4 w-full" variant="primary" onClick={() => {
      progressRepository.complete(unit, section, activity);
      onBack?.();
    }}>{t("Done")}</Button>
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
    <Card className="mt-3 rounded-3xl border border-[#eee8dc] bg-[#fffefa] p-4 shadow-[0_3px_0_#eee8dc,0_10px_28px_rgba(20,33,61,0.05)] sm:p-6">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex rounded-full bg-[#fff0e5] px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#d96520]">{t("Question")} {n}</span>
        {!touched && saved ? <span className={cn("text-xs font-semibold", saved.correct ? "text-ok" : "text-danger")}>{saved.correct ? t("Answered correctly before") : t("To practise again")}</span> : null}
      </div>
      <p className="text-xl font-bold leading-snug text-ink"><RichText text={item.prompt} lang={course.target} /></p>
      {item.type === "choice" ? (
        <div className="mt-3">
          <ChoiceList choices={item.choices} answer={item.correct} picked={picked} onPick={(i) => { setPicked(i); answer(i === item.correct); }} />
        </div>
      ) : (
        <form
          className="mt-4 grid gap-3"
          onSubmit={(e: FormEvent) => {
            e.preventDefault();
            if (shown || (item.type === "typed" && !given.trim())) return;
            setShown(true);
            if (item.type === "typed") answer(matchesKey(given, item.answer));
          }}
        >
          {item.type === "typed" ? (
            <input value={given} onChange={(e) => setGiven(e.target.value)} readOnly={shown} dir="auto" autoCapitalize="off" autoCorrect="off" spellCheck={false} aria-label={t("Your answer")} placeholder={t("Your answer")} className="h-14 w-full min-w-0 rounded-2xl border-2 border-[#e5e1d7] bg-white px-5 text-lg shadow-sm placeholder:text-muted/60 focus:border-accent focus-visible:outline-2 focus-visible:outline-accent" />
          ) : null}
          {!shown ? <Button type="submit" variant="primary" className={cn("min-h-12 rounded-2xl border-0 bg-[#ed6a1a] text-white hover:bg-[#d85b12]", item.type === "open" && "w-full")}>{item.type === "typed" ? t("Check") : t("Show a suggested answer")}</Button> : null}
        </form>
      )}
      {item.type === "choice" && picked !== null ? (
        <div role="status" className={cn("mt-4 rounded-3xl border p-5", picked === item.correct ? "border-[#b8e4d0] bg-ok-soft text-ok" : "border-[#f1c8c3] bg-danger-soft text-danger")}>
          <div className="flex items-center gap-3">
            <span className={cn("flex size-11 shrink-0 items-center justify-center rounded-full text-2xl font-bold text-white", picked === item.correct ? "bg-ok" : "bg-danger")}>{picked === item.correct ? "✓" : "×"}</span>
            <p className="text-xl font-bold">{picked === item.correct ? t("Good work") : t("Not quite")}</p>
          </div>
          <p className="mt-3 text-sm">{t("Answer")}: <span dir="auto" className="font-semibold">{item.choices[item.correct]}</span></p>
        </div>
      ) : null}
      {shown ? (
        <div role="status" className={cn("mt-4 rounded-3xl border p-5 text-sm", right === true ? "border-[#b8e4d0] bg-ok-soft text-ok" : right === false ? "border-[#f1c8c3] bg-danger-soft text-danger" : "border-[#e8e2d5] bg-[#fbf8ef] text-ink")}>
          {item.type === "typed" ? <p className="text-lg font-bold">{right ? t("Good work") : t("Not quite")}</p> : <p className="text-lg font-bold">{t("Answer")}</p>}
          <p>{item.type === "open" ? t("Suggested answer") : t("Answer")}: <span dir="auto" className="font-semibold">{item.answer}</span></p>
          {item.type === "open" && right === null ? (
            <div className="mt-2 flex flex-wrap gap-2">
              <Button size="sm" variant="success" onClick={() => answer(true)}>{t("I could say this")}</Button>
              <Button size="sm" variant="secondary" onClick={() => answer(false)}>{t("I need more practice")}</Button>
            </div>
          ) : null}
        </div>
      ) : null}
      {touched ? <Button size="sm" variant="ghost" className="mt-2" onClick={reset}>{t("Try again")}</Button> : null}
    </Card>
  );
}

function Comparison({ course, section }: { course: Course; section: Section }) {
  const phrases = section.phrases.filter((p) => p.source);
  return (
    <Card>
      <h2 className="text-lg">{t("Compare languages")}</h2>
      <p className="mt-1 text-sm text-muted">{t("Notice how the same meaning is expressed in each language.")}</p>
      {section.note ? <p className="mt-3 text-sm leading-6"><RichText text={section.note} lang={course.target} /></p> : null}
      <div className="mt-3 overflow-hidden rounded-lg border border-line">
        <table className="w-full text-sm">
          <thead>
            <tr>
              <th scope="col" className="bg-accent-soft p-3 text-start text-accent">{t("English")}</th>
              <th scope="col" className="bg-target-soft p-3 text-start text-target-strong">{t("French")}</th>
            </tr>
          </thead>
          <tbody>
            {phrases.map((p) => (
              <tr key={p.id} className="border-t border-line">
                <td lang={course.source} dir="auto" className="p-3 align-top">{p.source}</td>
                <td lang={course.target} dir="auto" className="p-3 align-top font-semibold">{p.target}</td>
              </tr>
            ))}
            {!phrases.length ? (
              <tr><td colSpan={2} className="p-3 text-muted">{t("Use the examples and explanation above to compare meaning and word order.")}</td></tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </Card>
  );
}

function AiPractice({ context, activity }: { context: () => AiContext; activity: AiActivity }) {
  if (!can("ai.handoff")) return null;
  return (
    <Card>
      <h2 className="text-lg">{t("Extra practice with AI")}</h2>
      <p className="mt-1 text-sm text-muted">{t("Practise this section with an assistant that receives the lesson context.")}</p>
      <PracticeWithAI activity={activity} context={context} only={[activity, "review", "correction", "conversation", "compare", "vocabulary"]} />
    </Card>
  );
}

function LearnSlides({ course, unit, section, done, context, onBack }: Props & { done: boolean; context: () => AiContext }) {
  const supplemental = section.supplemental ?? [];
  const label = (title: string) => title.split("—").at(-1)?.trim() || title;
  const expandedObjectives = supplemental.flatMap((lesson) => lesson.objectives.map((block) => ({ ...block, title: `${label(lesson.title)} · ${block.title}` })));
  const expandedSlides = supplemental.flatMap((lesson) => lesson.slides.map((block) => ({ ...block, title: `${label(lesson.title)} · ${block.title}` })));
  const expandedGrammar = supplemental.flatMap((lesson) => lesson.grammar.map((block) => ({ ...block, title: `${label(lesson.title)} · ${block.title}` })));
  const expandedVocabulary = supplemental.flatMap((lesson) => lesson.vocabulary.map((block) => ({ ...block, title: `${label(lesson.title)} · ${block.title}` })));
  const expandedExpressions = supplemental.flatMap((lesson) => lesson.expressions.map((block) => ({ ...block, title: `${label(lesson.title)} · ${block.title}` })));
  const slides = [
    ...(section.goals.length ? [<Card key="goals"><h2 className="text-lg">{t("You will be able to")}</h2><ul className="mt-2 list-disc ps-5 text-sm">{section.goals.map((g) => <li key={g}><RichText text={g} lang={course.target} /></li>)}</ul></Card>] : []),
    ...(expandedObjectives.length ? [<SupplementalBlocks key="expanded-objectives" title="Expanded learning objectives" blocks={expandedObjectives} lang={course.target} />] : []),
    ...(expandedSlides.map((slide, i) => <Card key={`expanded-slide-${i}`}><p className="text-xs font-semibold uppercase tracking-wide text-accent">Expanded lesson · {i + 1}/{expandedSlides.length}</p><h2 className="mt-1 text-lg">{slide.title}</h2><div className="mt-3"><MarkdownContent text={slide.body} lang={course.target} /></div></Card>) ?? []),
    ...(expandedGrammar.length ? [<SupplementalBlocks key="expanded-grammar" title="Grammar reference" blocks={expandedGrammar} lang={course.target} />] : []),
    ...(expandedVocabulary.length ? [<SupplementalBlocks key="expanded-vocabulary" title="Vocabulary" blocks={expandedVocabulary} lang={course.target} />] : []),
    ...(expandedExpressions.length ? [<SupplementalBlocks key="expanded-expressions" title="Functional expressions" blocks={expandedExpressions} lang={course.target} />] : []),
    <Card key="phrases"><h2 className="text-lg">{t("Core language")}</h2><Phrases course={course} unit={unit} section={section} save /></Card>,
    ...(section.note ? [<Note key="note" course={course} section={section} />] : []),
    <Comparison key="comparison" course={course} section={section} />,
    ...(section.criteria.length ? [<Card key="criteria"><h2 className="text-lg">{t("Check yourself")}</h2><ul className="mt-2 list-disc ps-5 text-sm">{section.criteria.map((c) => <li key={c}><RichText text={c} lang={course.target} /></li>)}</ul></Card>] : []),
    ...(section.task ? [<Card key="task"><h2 className="text-lg">{t("Try it")}</h2><p className="mt-2"><RichText text={section.task} lang={course.target} /></p><p className="mt-2 text-sm text-muted">{t("Try saying or writing your own response before moving on.")}</p></Card>] : []),
    <div key="finish" className="grid gap-3">
      <DoneButton unit={unit} section={section} activity="learn" done={done} onBack={onBack} />
      <AiPractice context={context} activity="grammar" />
    </div>,
  ];
  return <SlideDeck title={section.title} slides={slides} storageKey={`${section.id}/learn`} onBack={onBack} />;
}

function ListenSlides({ course, unit, section, done, context, onBack }: Props & { done: boolean; context: () => AiContext }) {
  const supplemental = section.supplemental ?? [];
  const label = (title: string) => title.split("—").at(-1)?.trim() || title;
  const expandedVocabulary = supplemental.flatMap((lesson) => lesson.vocabulary.map((block) => ({ ...block, title: `${label(lesson.title)} · ${block.title}` })));
  const expandedExpressions = supplemental.flatMap((lesson) => lesson.expressions.map((block) => ({ ...block, title: `${label(lesson.title)} · ${block.title}` })));
  const slides = [
    ...section.phrases.map((p) => (
      <Card key={p.id}>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{t("Listen")}</p>
        <p lang={course.target} dir="auto" className="mt-3 text-2xl font-semibold">{p.target}</p>
        {p.source ? <p lang={course.source} dir="auto" className="mt-2 text-muted">{p.source}</p> : null}
        <ListenButton text={p.target} code={course.target} />
      </Card>
    )),
    ...(expandedVocabulary.length ? [<SupplementalBlocks key="listen-vocabulary" title="Expanded vocabulary" blocks={expandedVocabulary} lang={course.target} />] : []),
    ...(expandedExpressions.length ? [<SupplementalBlocks key="listen-expressions" title="Useful expressions" blocks={expandedExpressions} lang={course.target} />] : []),
    <div key="finish" className="grid gap-3">
      <DoneButton unit={unit} section={section} activity="listen" done={done} onBack={onBack} />
      <AiPractice context={context} activity="review" />
    </div>,
  ];
  return <SlideDeck title={t("Listen")} slides={slides} storageKey={`${section.id}/listen`} onBack={onBack} />;
}

function SpeakSlides({ course, unit, section, done, context, onBack }: Props & { done: boolean; context: () => AiContext }) {
  const [said, setSaid] = useState<Record<string, boolean>>({});
  const supplemental = section.supplemental ?? [];
  const label = (title: string) => title.split("—").at(-1)?.trim() || title;
  const expandedDialogues = supplemental.flatMap((lesson) => lesson.dialogues.map((block) => ({ ...block, title: `${label(lesson.title)} · ${block.title}` })));
  const expandedSpeaking = supplemental.flatMap((lesson) => lesson.speaking.map((block) => ({ ...block, title: `${label(lesson.title)} · ${block.title}` })));
  const slides = [
    ...section.phrases.map((p) => (
      <Card key={p.id}>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{t("Say it aloud")}</p>
        <p lang={course.target} dir="auto" className="mt-3 text-2xl font-semibold">{p.target}</p>
        {p.source ? <p lang={course.source} dir="auto" className="mt-2 text-muted">{p.source}</p> : null}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <ListenButton text={p.target} code={course.target} />
          <Button size="sm" variant={said[p.id] ? "success" : "secondary"} aria-pressed={Boolean(said[p.id])} onClick={() => setSaid({ ...said, [p.id]: !said[p.id] })}>{t("I said it")}</Button>
        </div>
      </Card>
    )),
    ...(section.dialogue.length ? [<div key="conversation"><h2 className="mb-3 text-lg">{t("Conversation")}</h2><Dialogue course={course} section={section} /></div>] : []),
    ...(expandedDialogues.length ? [<SupplementalBlocks key="expanded-dialogues" title="Realistic dialogues" blocks={expandedDialogues} lang={course.target} />] : []),
    ...(expandedSpeaking.length ? [<SupplementalBlocks key="expanded-speaking" title="Speaking activities" blocks={expandedSpeaking} lang={course.target} />] : []),
    <div key="finish" className="grid gap-3">
      <p className="rounded-md bg-paper-deep p-3 text-sm">{t("The app does not record or score your pronunciation. Practise the conversation aloud, then try it with AI.")}</p>
      <DoneButton unit={unit} section={section} activity="speak" done={done} onBack={onBack} />
      <AiPractice context={context} activity={section.dialogue.length ? "roleplay" : "speaking"} />
    </div>,
  ];
  return <SlideDeck title={t("Speaking")} slides={slides} storageKey={`${section.id}/speak`} onBack={onBack} />;
}

function WriteSlides({ course, unit, section, context, done, onBack }: Props & { done: boolean; context: () => AiContext }) {
  const supplemental = section.supplemental ?? [];
  const label = (title: string) => title.split("—").at(-1)?.trim() || title;
  const expandedWriting = supplemental.flatMap((lesson) => lesson.writing.map((block) => ({ ...block, title: `${label(lesson.title)} · ${block.title}` })));
  const expandedAssessment = supplemental.flatMap((lesson) => lesson.assessment.map((block) => ({ ...block, title: `${label(lesson.title)} · ${block.title}` })));
  const answers = useLearner((p) => p.course.answers);
  const count = section.exercises.filter((e) => answers[e.id]?.correct).length;
  const all = section.exercises.length > 0 && count === section.exercises.length;
  useEffect(() => {
    if (!all) return;
    progressRepository.complete(unit, section, "practice");
    progressRepository.endSession(unit, section);
  }, [all, unit, section]);
  const slides = [
    ...(expandedWriting.length ? [<SupplementalBlocks key="expanded-writing" title="Expanded writing activities" blocks={expandedWriting} lang={course.target} />] : []),
    ...(expandedAssessment.length ? [<SupplementalBlocks key="expanded-assessment" title="Practice and assessment" blocks={expandedAssessment} lang={course.target} />] : []),
    ...section.exercises.map((item, i) => <Question key={item.id} course={course} unit={unit} section={section} item={item} n={i + 1} />),
    <div key="finish" className="grid gap-3">
      <p className="text-sm text-muted">{t("{done} of {total} correct", { done: count, total: section.exercises.length })}</p>
      {all ? <p role="status" className="rounded-md bg-ok-soft p-3 text-center font-semibold text-ok">{t("Activity completed")}</p> : null}
      <AiPractice context={context} activity="writing" />
      <DoneButton unit={unit} section={section} activity="practice" done={all} onBack={onBack} />
    </div>,
  ];
  return <SlideDeck title={t("Write")} slides={slides} storageKey={`${section.id}/write`} onBack={onBack} />;
}


function ReviewSlides({ course, unit, section, context, onBack }: Props & { done: boolean; context: () => AiContext }) {
  const answers = useLearner((p) => p.course.answers);
  // Review only uses questions with an answer key the app can check deterministically.
  const questions = section.exercises.filter((item) => item.type === "choice" || item.type === "typed");
  const correct = questions.filter((item) => answers[item.id]?.correct).length;
  const allCorrect = questions.length > 0 && correct === questions.length;
  useEffect(() => {
    if (!allCorrect) return;
    progressRepository.complete(unit, section, "review");
  }, [allCorrect, unit, section]);
  const slides = [
    <Card key="intro">
      <h2 className="text-lg font-semibold">{t("Quick review")}</h2>
      <p className="mt-2 text-sm text-muted">{t("Choose an answer or complete the missing word. Your answer is checked immediately, and you can try again.")}</p>
      <p className="mt-3 text-sm font-semibold text-accent">{t("{done} of {total} correct", { done: correct, total: questions.length })}</p>
    </Card>,
    ...questions.map((item, index) => <Question key={item.id} course={course} unit={unit} section={section} item={item} n={index + 1} />),
    <div key="finish" className="grid gap-3">
      <p className="text-sm text-muted">{t("{done} of {total} correct", { done: correct, total: questions.length })}</p>
      {allCorrect ? <p role="status" className="rounded-md bg-ok-soft p-3 text-center font-semibold text-ok">{t("Review completed")}</p> : <p className="rounded-md bg-paper p-3 text-sm">{t("Correct every answer to complete this review. You can try each question again.")}</p>}
      <DoneButton unit={unit} section={section} activity="review" done={allCorrect} onBack={onBack} />
    </div>,
  ];
  return <SlideDeck title={t("Review")} slides={slides} storageKey={section.id + "/review"} onBack={onBack} />;
}

function VocabularySlides({ course, unit, section, context, done, onBack }: Props & { done: boolean; context: () => AiContext }) {
  const cards = useLearner((p) => p.leitnerCards);
  const addCard = useProgress((s) => s.addLeitnerCard);
  const words = section.phrases.slice(0, 10);
  const pairs = Array.from({ length: Math.ceil(words.length / 2) }, (_, i) => words.slice(i * 2, i * 2 + 2));
  const slides = [
    ...pairs.map((pair, i) => <Card key={i}>
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">New words · {i * 2 + 1}–{Math.min(i * 2 + 2, words.length)} / {words.length}</p>
      <div className="mt-3 grid gap-4">
        {pair.map((word) => {
          const normalize = (value: string) => value.toLocaleLowerCase().replace(/[.!?,]/g, "").trim();
          const saved = cards.some((card) => normalize(card.target) === normalize(word.target));
          const example = section.dialogue.find((line) => normalize(line.text).includes(normalize(word.target)));
          const exampleTranslation = example
            ? section.phrases.find((phrase) => normalize(phrase.target) === normalize(example.text))?.source
            : undefined;
          return <div key={word.id} className="rounded-lg border border-line bg-paper p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-accent">{t("Useful expression")}</p>
            <p lang={course.target} dir="auto" className="mt-1 text-xl font-semibold">{word.target}</p>
            <p lang={course.source} dir="auto" className="mt-1 text-sm text-muted">{word.source ?? "—"}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <ListenButton text={word.target} code={course.target} />
              <Button size="sm" variant="secondary" disabled={saved || !word.source} onClick={() => addCard({ target: word.target, base: word.source!, level: course.level, example: example?.text })}>
                {saved ? "✓ " + t("Leitner") : "+ " + t("Add to Leitner")}
              </Button>
            </div>
            {example ? (
              <div className="mt-3 rounded-md bg-card p-3">
                <p className="text-xs font-semibold text-muted">{t("Example from this lesson")}</p>
                <p lang={course.target} dir="auto" className="mt-1 text-sm font-medium">{example.text}</p>
                {exampleTranslation ? <p lang={course.source} dir="auto" className="mt-1 text-sm text-muted">{exampleTranslation}</p> : null}
              </div>
            ) : null}
          </div>;
        })}
      </div>
    </Card>),
    <div key="finish" className="grid gap-3">
      <DoneButton unit={unit} section={section} activity="vocabulary" done={done} onBack={onBack} />
    </div>,
  ];
  return <SlideDeck title={t("New words")} slides={slides} storageKey={section.id + "/vocabulary"} onBack={onBack} />;
}

function ConversationSlides({ course, unit, section, context, done, onBack }: Props & { done: boolean; context: () => AiContext }) {
  const [mode, setMode] = useState<"guided" | "free" | null>(null);
  const guidedContext = () => ({ ...context(), question: "Speaking & Listening mode: Act as a patient French A1 pronunciation and listening coach for this exact lesson. First practise its key phrases with me, then give one short listening-comprehension question at a time using a short French utterance and ask me what I understood. Invite me to repeat and say a sentence aloud. Correct pronunciation only when voice/audio input actually lets you assess it; otherwise explain mouth position and sounds without pretending to hear me. Correct grammar and word choice gently, explain in English, compare French with English, and wait after every question." });
  const freeContext = () => ({ ...context(), question: "Free Conversation mode: Start a natural, friendly role-play in French at CEFR A1 around this lesson's topic and vocabulary. Stay in character, ask one short question at a time, and let me lead the exchange. Keep French simple and realistic. After each answer, briefly show a corrected natural version when needed and explain the most useful correction in English. Recycle lesson vocabulary without turning this into a quiz." });
  const slides = [
    <Card key="choose">
      <h2 className="text-lg font-semibold">{t("Choose your conversation practice")}</h2>
      <p className="mt-2 text-sm text-muted">{t("Both modes use this lesson and your French A1 level.")}</p>
      <div className="mt-4 grid gap-3">
        <Button className="w-full justify-start" onClick={() => setMode("guided")}>{t("Speaking & Listening")}</Button>
        <p className="text-sm text-muted">{t("Practise lesson phrases, pronunciation and listening comprehension with guided feedback.")}</p>
        <Button variant="secondary" className="w-full justify-start" onClick={() => setMode("free")}>{t("Free Conversation")}</Button>
        <p className="text-sm text-muted">{t("Have a natural role-play about the lesson topic, with gentle corrections.")}</p>
      </div>
    </Card>,
    ...(mode ? [
      <Card key="mode">
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">{mode === "guided" ? t("Speaking & Listening") : t("Free Conversation")}</p>
        <h2 className="mt-2 text-lg font-semibold">{section.title}</h2>
        {mode === "guided" ? <><p className="mt-2 text-sm text-muted">{t("Listen to the lesson dialogue, follow the transcript and repeat key phrases.")}</p><Dialogue course={course} section={section} /></> : <><p className="mt-2 text-sm text-muted">{t("Use these lesson expressions as a starting point for a natural exchange.")}</p><Phrases course={course} unit={unit} section={section} /></>}
        <Button variant="ghost" className="mt-3" onClick={() => setMode(null)}>{t("Choose another mode")}</Button>
      </Card>,
      <AiPractice context={mode === "guided" ? guidedContext : freeContext} activity={mode === "guided" ? "speaking" : "conversation"} />,
    ] : []),
    <div key="finish"><DoneButton unit={unit} section={section} activity="conversation" done={done} onBack={onBack} /></div>,
  ];
  return <SlideDeck title={t("Conversation")} slides={slides} storageKey={section.id + "/conversation"} onBack={onBack} />;
}

export function ActivityView({ activity, done, ...props }: Props & { activity: Activity; done: boolean; context: () => AiContext; startAdvanced?: boolean; startBasic?: boolean }) {
  if (props.section.id === "a1-u01-l01-s" && (activity === "learn" || activity === "practice")) {
    return <A1LessonStages {...props} activity={activity} done={done} />;
  }
  if (activity === "learn" || activity === "compare") return <LearnSlides {...props} done={done} />;
  if (activity === "vocabulary") return <VocabularySlides {...props} done={done} />;
  if (activity === "conversation") return <ConversationSlides {...props} done={done} />;
  if (activity === "practice") return <WriteSlides {...props} done={done} />;
  if (activity === "review") return <ReviewSlides {...props} done={done} />;
  return <LearnSlides {...props} done={done} />;
}

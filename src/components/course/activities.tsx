import { useEffect, useRef, useState, type FormEvent } from "react";
import { PracticeWithAI } from "@/components/practice-with-ai";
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

function ListenFirstCard({ course, section }: { course: Course; section: Section }) {
  const [revealed, setRevealed] = useState(false);
  const [playing, setPlaying] = useState(-1);
  const stop = useRef<(() => void) | null>(null);
  useEffect(() => () => stopSpeaking(), []);
  const lines = section.dialogue.map((line) => line.text);
  if (!section.phrases.length && !lines.length) return null;
  return (
    <Card>
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">Step 1 · Listen first</p>
      <h2 className="mt-1 text-lg">Listen before reading</h2>
      <p className="mt-2 text-sm text-muted">Listen to the French phrases and conversation first. Try to recognise familiar sounds and the general situation before revealing the written text.</p>
      {section.phrases.length ? (
        <ul className="mt-3 grid gap-2">
          {section.phrases.map((phrase, index) => (
            <li key={phrase.id} className="flex items-center justify-between gap-3 rounded-md bg-paper p-2">
              <span className="min-w-0 flex-1 text-sm">
                <span className="block font-medium" lang={course.target}>{revealed ? phrase.target : `Phrase ${index + 1}`}</span>
                {revealed && phrase.source ? <span className="block text-muted" lang={course.source}>{phrase.source}</span> : null}
              </span>
              <ListenButton text={phrase.target} code={course.target} label={`Play phrase ${index + 1}`} />
            </li>
          ))}
        </ul>
      ) : null}
      {lines.length ? (
        <div className="mt-3 rounded-lg border border-line p-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-sm font-semibold">Conversation audio</h3>
            <Button
              size="sm"
              variant="secondary"
              disabled={!canSpeak()}
              onClick={() => {
                if (playing >= 0) return stop.current?.();
                stop.current = speakSequence(lines, setPlaying);
              }}
            >
              {playing >= 0 ? <Square className="size-4" /> : <Play className="size-4" />}
              {playing >= 0 ? t("Stop") : t("Play conversation")}
            </Button>
          </div>
          <ol className="mt-2 grid gap-2">
            {section.dialogue.map((line, index) => (
              <li key={line.id} className={cn("flex items-center gap-2 rounded-md p-2 text-sm", playing === index ? "bg-target-soft" : "bg-paper")}>
                <span className="shrink-0 text-xs font-bold text-muted">{line.speaker}</span>
                <span className="min-w-0 flex-1" lang={course.target}>{revealed ? line.text : "••••••••"}</span>
                <ListenButton text={line.text} code={course.target} label={`Play line ${index + 1}`} />
              </li>
            ))}
          </ol>
        </div>
      ) : null}
      <Button className="mt-3 w-full" size="sm" variant="secondary" onClick={() => setRevealed((value) => !value)}>
        {revealed ? t("Hide transcript") : t("Reveal transcript")}
      </Button>
    </Card>
  );
}

function SpeakingWarmupCard({ course, section }: { course: Course; section: Section }) {
  const [practised, setPractised] = useState(false);
  if (!section.phrases.length && !section.dialogue.length) return null;
  return (
    <Card>
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">Step 2 · Speak from the start</p>
      <h2 className="mt-1 text-lg">Say it aloud</h2>
      <p className="mt-2 text-sm text-muted">Repeat the expressions, then try to say one again without looking. Change a detail so the sentence is true for you. This is a self-practice check, not an automatic pronunciation score.</p>
      <ul className="mt-3 grid gap-2">
        {section.phrases.slice(0, 5).map((phrase) => (
          <li key={phrase.id} className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-paper p-2">
            <span className="min-w-0 flex-1">
              <span className="block font-semibold" lang={course.target}>{phrase.target}</span>
              {phrase.source ? <span className="block text-sm text-muted" lang={course.source}>{phrase.source}</span> : null}
            </span>
            <ListenButton text={phrase.target} code={course.target} label={t("Listen again")} />
          </li>
        ))}
      </ul>
      <Button className="mt-3 w-full" size="sm" variant={practised ? "success" : "secondary"} aria-pressed={practised} onClick={() => setPractised((value) => !value)}>
        {practised ? t("Speaking practice completed") : t("I practised saying these aloud")}
      </Button>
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
      <PracticeWithAI activity={activity} context={context} only={[activity, "speaking", "conversation", "roleplay", "writing", "review", "correction", "compare", "vocabulary", "grammar"]} />
    </Card>
  );
}

function ReadingCard({ reading }: { reading: NonNullable<Section["reading"]> }) {
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [formChecked, setFormChecked] = useState(false);
  return (
    <Card>
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">Reading · A1</p>
      <h2 className="mt-1 text-lg">{reading.title}</h2>
      <div className="mt-3 whitespace-pre-line rounded-lg bg-paper p-4 text-sm leading-7" lang="fr">{reading.text}</div>
      {reading.form?.length ? (
        <div className="mt-3 overflow-hidden rounded-lg border border-line">
          <h3 className="bg-paper px-3 py-2 text-sm font-semibold">Formulaire · Personal information</h3>
          <dl className="grid grid-cols-1 divide-y divide-line sm:grid-cols-2">
            {reading.form.map((field) => <div key={field.label} className="grid gap-1 p-3 text-sm"><dt className="font-semibold" lang="fr">{field.label}</dt><dd lang="fr">{field.value}</dd></div>)}
          </dl>
          <form className="border-t border-line p-3" onSubmit={(event) => { event.preventDefault(); setFormChecked(true); }}>
            <p className="mb-3 text-sm font-semibold">Your turn: complete a personal information form.</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {reading.form.map((field) => <label key={`practice-${field.label}`} className="grid gap-1 text-sm"><span lang="fr" className="font-medium">{field.label}</span><input value={formValues[field.label] ?? ""} onChange={(event) => { setFormValues({ ...formValues, [field.label]: event.target.value }); setFormChecked(false); }} placeholder={`Example: ${field.value}`} className="h-10 min-w-0 rounded-md border border-line bg-paper px-3" /></label>)}
            </div>
            <Button type="submit" variant="secondary" className="mt-3">Check completed fields</Button>
            {formChecked ? <p role="status" className="mt-2 text-sm text-muted">{reading.form.filter((field) => formValues[field.label]?.trim()).length} / {reading.form.length} fields completed. Compare your entries with the example above.</p> : null}
          </form>
        </div>
      ) : null}
      {reading.questions.length ? <div className="mt-4"><h3 className="mb-2 text-sm font-semibold">Check your understanding</h3><ol className="grid gap-2">{reading.questions.map((item, i) => <li key={i} className="rounded-lg border border-line p-3"><p className="text-sm font-medium">{i+1}. {item.question}</p><details className="mt-2 text-sm"><summary className="cursor-pointer font-semibold text-accent">Show answer</summary><p className="mt-2" lang="fr">{item.answer}</p></details></li>)}</ol></div> : null}
    </Card>
  );
}

function IntegratedPracticeSlides({ unit, section, done, context, onBack }: Props & { done: boolean; context: () => AiContext }) {
  const stages = [
    { number: "01", title: "Guided Practice", description: "Practise the lesson in small steps. The assistant can give hints, ask follow-up questions and explain corrections.", activity: "guided-integrated" as const },
    { number: "02", title: "Independent Challenge", description: "Use the lesson language in a new everyday situation. Try first without hints or model answers.", activity: "independent-integrated" as const },
    { number: "03", title: "Final Assessment", description: "Complete a realistic task and receive feedback based only on the language evidence you provide.", activity: "final-assessment" as const },
  ];
  const slides = [
    <Card key="integrated-intro">
      <p className="text-xs font-semibold uppercase tracking-wide text-accent">Lesson completion · Stage 2</p>
      <h2 className="mt-1 text-xl">Use everything you have learned</h2>
      <p className="mt-2 text-sm leading-6 text-muted">Integrated Practice connects the lesson skills in realistic situations. It is an optional AI-supported extension: your core learning path remains available without an AI handoff.</p>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {stages.map((stage) => <div key={stage.number} className="rounded-lg bg-paper p-2 text-center"><span className="block text-xs font-bold text-accent">{stage.number}</span><span className="mt-1 block text-xs font-semibold">{stage.title}</span></div>)}
      </div>
      {!can("ai.handoff") ? <p className="mt-4 rounded-lg bg-paper p-3 text-sm text-muted">AI practice is not available in the current access mode. You can still complete the lesson learning activities.</p> : null}
    </Card>,
    ...stages.map((stage) => (
      <Card key={stage.activity}>
        <p className="text-xs font-semibold uppercase tracking-wide text-accent">Integrated Practice · {stage.number}/03</p>
        <h2 className="mt-1 text-xl">{stage.title}</h2>
        <p className="mt-2 text-sm leading-6 text-muted">{stage.description}</p>
        {can("ai.handoff") ? <PracticeWithAI context={context} activity={stage.activity} only={[stage.activity]} /> : null}
      </Card>
    )),
    <Card key="integrated-finish">
      <h2 className="text-lg">Finish this lesson's integrated practice</h2>
      <p className="mt-2 text-sm text-muted">The AI conversation takes place outside the app. After you finish the stages you chose, return here and confirm completion. This is a learner confirmation, not an automatically verified assessment result.</p>
      <DoneButton unit={unit} section={section} activity="integrated" done={done} />
    </Card>,
  ];
  return <SlideDeck title={t("Integrated Practice")} slides={slides} storageKey={`${section.id}/integrated-v1`} onBack={onBack} />;
}
function LearnSlides({ course, unit, section, done, context, onBack }: Props & { done: boolean; context: () => AiContext }) {
  const supplemental = section.supplemental ?? [];
  const label = (title: string) => title.split("—").at(-1)?.trim() || title;
  const expandedObjectives = supplemental.flatMap((lesson) => lesson.objectives.map((block) => ({ ...block, title: `${label(lesson.title)} · ${block.title}` })));
  const expandedSlides = supplemental.flatMap((lesson) => lesson.slides.map((block) => ({ ...block, title: `${label(lesson.title)} · ${block.title}` })));
  const expandedGrammar = supplemental.flatMap((lesson) => lesson.grammar.map((block) => ({ ...block, title: `${label(lesson.title)} · ${block.title}` })));
  const expandedVocabulary = supplemental.flatMap((lesson) => lesson.vocabulary.map((block) => ({ ...block, title: `${label(lesson.title)} · ${block.title}` })));
  const expandedExpressions = supplemental.flatMap((lesson) => lesson.expressions.map((block) => ({ ...block, title: `${label(lesson.title)} · ${block.title}` })));
  // Units 1–5 use the authored four-stage learning sequence as the complete Main Learning flow.
  // Do not prepend legacy objectives or append the old grammar/vocabulary/activity blocks here.
  if (/^a1-u0[1-5]-l\d{2}-s$/.test(section.id) && expandedSlides.length === 4) {
    const listeningAlreadyFirst = /listen/i.test(expandedSlides[0]?.title ?? "");
    const speakingAlreadySecond = /speak/i.test(expandedSlides[1]?.title ?? "");
    const slides = [
      ...(!listeningAlreadyFirst ? [<ListenFirstCard key="listen-first" course={course} section={section} />] : []),
      ...(!speakingAlreadySecond ? [<SpeakingWarmupCard key="speaking-warmup" course={course} section={section} />] : []),
      ...expandedSlides.map((slide, i) => (
        <Card key={`four-part-slide-${i}`}>
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">Main Learning · {i + 1}/4</p>
          <h2 className="mt-1 text-lg">{slide.title}</h2>
          <div className="mt-3"><MarkdownContent text={slide.body} lang={course.target} /></div>
          {i === 3 ? (
            <div className="mt-5 grid gap-3">
              <DoneButton unit={unit} section={section} activity="learn" done={done} />
              <AiPractice context={context} activity="speaking" />
            </div>
          ) : null}
        </Card>
      )),
    ];
    if (section.reading) slides.push(<ReadingCard key="independent-reading" reading={section.reading} />);
    return <SlideDeck title={t("Main Learning")} slides={slides} storageKey={`${section.id}/main-learning-v4`} onBack={onBack} />;
  }

  const slides = [
    <ListenFirstCard key="listen-first" course={course} section={section} />,
    <SpeakingWarmupCard key="speaking-warmup" course={course} section={section} />,
    ...(section.reading ? [<ReadingCard key="independent-reading" reading={section.reading} />] : []),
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
      <DoneButton unit={unit} section={section} activity="learn" done={done} />
      <AiPractice context={context} activity="speaking" />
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
    <ListenFirstCard key="listen-first" course={course} section={section} />,
    ...(expandedVocabulary.length ? [<SupplementalBlocks key="listen-vocabulary" title="Expanded vocabulary" blocks={expandedVocabulary} lang={course.target} />] : []),
    ...(expandedExpressions.length ? [<SupplementalBlocks key="listen-expressions" title="Useful expressions" blocks={expandedExpressions} lang={course.target} />] : []),
    <div key="finish" className="grid gap-3">
      <DoneButton unit={unit} section={section} activity="listen" done={done} />
      <AiPractice context={context} activity="review" />
    </div>,
  ];
  return <SlideDeck title={t("Listen")} slides={slides} storageKey={`${section.id}/listen-v2`} onBack={onBack} />;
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
      <DoneButton unit={unit} section={section} activity="speak" done={done} />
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
  const count = section.exercises.filter((e) => answers[e.id]).length;
  const all = count === section.exercises.length;
  useEffect(() => {
    if (!all) return;
    progressRepository.complete(unit, section, "practice");
    progressRepository.endSession(unit, section);
  }, [all, unit, section]);
  const slides = [
    ...(section.task ? [<Card key="task"><h2 className="text-lg">{t("Writing task")}</h2><p className="mt-2"><RichText text={section.task} lang={course.target} /></p><p className="mt-2 text-sm text-muted">{t("Write your own response, then compare it with the suggested answer.")}</p></Card>] : []),
    ...(expandedWriting.length ? [<SupplementalBlocks key="expanded-writing" title="Expanded writing activities" blocks={expandedWriting} lang={course.target} />] : []),
    ...(expandedAssessment.length ? [<SupplementalBlocks key="expanded-assessment" title="Practice and assessment" blocks={expandedAssessment} lang={course.target} />] : []),
    ...section.exercises.map((item, i) => <Question key={item.id} course={course} unit={unit} section={section} item={item} n={i + 1} />),
    <div key="finish" className="grid gap-3">
      <p className="text-sm text-muted">{t("{done} of {total} answered", { done: count, total: section.exercises.length })}</p>
      {all ? <p role="status" className="rounded-md bg-ok-soft p-3 text-center font-semibold text-ok">{t("Activity completed")}</p> : null}
      <AiPractice context={context} activity="writing" />
    </div>,
  ];
  return <SlideDeck title={t("Write")} slides={slides} storageKey={`${section.id}/write`} onBack={onBack} />;
}

export function ActivityView({ activity, done, ...props }: Props & { activity: Activity; done: boolean; context: () => AiContext }) {
  if (activity === "learn" || activity === "compare") return <LearnSlides {...props} done={done} />;
  if (activity === "listen") return <ListenSlides {...props} done={done} />;
  if (activity === "speak") return <SpeakSlides {...props} done={done} />;
  if (activity === "practice") return <WriteSlides {...props} done={done} />;
  if (activity === "integrated") return <IntegratedPracticeSlides {...props} done={done} />;
  return <LearnSlides {...props} done={done} />;
}

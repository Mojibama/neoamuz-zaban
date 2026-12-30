import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PracticeWithAI } from "@/components/practice-with-ai";
import { MarkdownContent } from "@/components/course/markdown-content";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { AiActivity, AiContext } from "@/lib/ai/prompt";
import type { Activity } from "@/core/course/progress";
import type { Course, Section, Unit } from "@/core/course/types";
import { progressRepository } from "@/data/repositories/progress";
import { t } from "@/lib/i18n";
import { matchesKey } from "@/core/course/answers";
import { useLearner } from "@/lib/progress";

type StageContent = { basic: string[]; advanced: string[]; ai: AiActivity };
type StageProps = {
  course: Course; unit: Unit; section: Section; activity: Extract<Activity, "learn" | "listen" | "speak" | "practice" | "review">;
  done: boolean; context: () => AiContext; onBack?: () => void;
};

const CONTENT: Record<StageProps["activity"], StageContent> = {
  learn: {
    ai: "grammar",
    basic: [
      `## 1. Start with a greeting\n\n**Situation:** You enter a small shop in France during the day.\n\n# Bonjour !\n\n**English:** Hello! / Good morning!\n\n*Bonjour* is a common daytime greeting. In many French service interactions, greeting the person before making a request is an important politeness habit.\n\n**Compare with English:** English speakers may sometimes begin a short request without saying “hello”. In French, starting with *Bonjour* is a useful everyday convention.\n\n**Quick check:** You enter a shop during the day. Choose: *Au revoir* / *Bonjour* / *Bonne nuit*.\n\n**Answer:** *Bonjour !*`,
      `## 2. Two useful greetings\n\n| French | Natural English meaning | Basic use |\n|---|---|---|\n| Bonjour ! | Hello! / Good morning! | Common daytime greeting |\n| Bonsoir ! | Hello! / Good evening! | Evening greeting |\n| Salut ! | Hi! | Informal greeting; also informal goodbye |\n\n**Compare with English:** English often separates “Good morning”, “Good afternoon” and “Good evening”. French commonly uses *Bonjour* broadly during the day and *Bonsoir* in the evening.\n\n**Quick check:** Which is the safer greeting for someone you do not know?\n\n**Answer:** *Bonjour !*`,
      `## 3. Ask how someone is\n\n| French | English | Use |\n|---|---|---|\n| Ça va ? | How are you? / How's it going? | Informal |\n| Comment allez-vous ? | How are you? | Polite or plural |\n\n**Compare with English:** English *you* does not show the familiar/polite distinction in the same way. French changes the expression to fit the relationship.\n\n**Quick check:** You greet a neighbour you do not know well. Which is a good polite option?\n\n**Answer:** *Comment allez-vous ?*`,
      `## 4. Answer and return the question\n\n- *Ça va bien, merci.* — I'm fine, thank you.\n- *Très bien, merci.* — Very well, thank you.\n- *Ça va.* — I'm okay.\n- *Pas mal.* — Not bad.\n\nReturn the question: *Et vous ?* (polite/plural) or *Et toi ?* (familiar singular).\n\n**Mini-dialogue**\n\nA: Bonjour ! Comment allez-vous ?\n\nB: Très bien, merci. Et vous ?\n\nA: Ça va bien, merci.\n\n**Compare with English:** “And you?” works in both languages, but French changes *toi/vous* to match the relationship.`,
      `## 5. Say goodbye and put it together\n\n| French | English | Use |\n|---|---|---|\n| Au revoir ! | Goodbye! | General farewell |\n| À bientôt ! | See you soon! | Expect to meet again |\n| Bonne journée ! | Have a good day! | Daytime farewell |\n\n**Remember:** *Bonjour* opens an interaction; *Bonne journée* is commonly used when leaving.\n\n**Mini-dialogue**\n\nA: Bonjour, madame.\n\nB: Bonjour !\n\nA: Comment allez-vous ?\n\nB: Très bien, merci. Et vous ?\n\nA: Ça va bien, merci. Au revoir !\n\nB: Bonne journée !\n\n**Basic check:** Can you recognise *Bonjour*, *Bonsoir* and *Salut*, choose a polite question, understand this exchange and select a suitable farewell? That's enough for Basic.`,
    ],
    advanced: [
      `## A1. Familiar and polite: tu and vous\n\n- *tu*: one person addressed familiarly.\n- *vous*: more than one person, or one person addressed politely/formally.\n\n| Familiar | Polite |\n|---|---|\n| Salut ! | Bonjour, madame / monsieur. |\n| Ça va ? | Comment allez-vous ? |\n| Et toi ? | Et vous ? |\n\n**Compare with English:** English *you* can refer to a friend, a stranger, one person or several people. French makes a distinction that English usually leaves to context. *Vous* is not always formal; it is also plural. When unsure in a first interaction with an adult, *vous* is usually the safer choice.`,
      `## A2. A closer look at aller\n\n*Comment allez-vous ?* uses *aller* (“to go”), but in this greeting it asks about someone's well-being. Do not translate it word for word.\n\n| Subject | Present form |\n|---|---|\n| je | vais |\n| tu | vas |\n| il / elle / on | va |\n| nous | allons |\n| vous | allez |\n| ils / elles | vont |\n\nFocus on *Comment vas-tu ?*, *Comment allez-vous ?* and *Ça va ?*.\n\n**Compare with English:** English says “How are you?” with *be*. French commonly uses *aller* in this expression; translate the meaning, not the literal verb.`,
      `## A3. More natural responses\n\n- *Comme ci, comme ça.* — So-so.\n- *Pas très bien.* — Not very well.\n- *Ça ne va pas très bien.* — I'm not doing very well.\n- *Ça va super !* — I'm doing great! (informal)\n\nIn standard written French, *ne* and *pas* surround the conjugated verb. In informal speech, speakers often omit *ne*. For beginner writing, use the complete form.`,
      `## A4. Greeting or farewell?\n\n| Expression | Function |\n|---|---|\n| Bonjour | Daytime greeting |\n| Bonsoir | Evening greeting |\n| Bonne journée | Daytime farewell |\n| Bonne soirée | Evening farewell |\n| Bonne nuit | Usually said before sleep or at the end of the night |\n\n**Compare with English:** “Good evening” can be a greeting; “Have a good evening” is a farewell. French distinguishes *Bonsoir* and *Bonne soirée*. Do not use *Bonne nuit* as the default greeting when entering a restaurant in the evening; use *Bonsoir*.`,
      `## A5. Choose the expression from the situation\n\n| Situation | Natural French |\n|---|---|\n| Entering a shop at 10:00 | Bonjour ! |\n| Meeting someone at a restaurant in the evening | Bonsoir ! |\n| Leaving a shop during the day | Bonne journée ! |\n| Leaving friends and expecting to meet soon | À bientôt ! |\n| Someone is going to bed | Bonne nuit ! |\n\n**Think about the purpose:** Are you arriving, leaving, or saying good night before sleep? The situation matters more than a literal translation.`,
      `## A6. Similar words, different jobs\n\n- *Bonsoir* opens an evening interaction.\n- *Bonne soirée* wishes someone a pleasant evening as they leave.\n- *Bonne nuit* is associated with bedtime.\n- *Salut* can be either an informal hello or an informal goodbye.\n- *Au revoir* is a general farewell; *À bientôt* suggests you expect to meet again.\n\n**Compare with English:** English “Good evening” and “Have a good evening” are close in wording but have different functions. French makes that distinction visible in the expression itself.`,
      `## A7. Keep the relationship consistent\n\n| Familiar exchange | Polite exchange |\n|---|---|\n| Salut ! | Bonjour, madame / monsieur. |\n| Ça va ? | Comment allez-vous ? |\n| Et toi ? | Et vous ? |\n| À plus ! | Au revoir ! |\n\nDo not mix *Et toi ?* with *Comment allez-vous ?* in a simple exchange. The first belongs with familiar *tu* language; the second belongs with polite or plural *vous* language.\n\n**Final challenge:** Read each column aloud as one complete conversation. Then identify which one you would use with a close friend and which one you would use with a neighbour you do not know well.`,
    ],
  },
  listen: {
    ai: "review",
    basic: [
      `## 1. Listen to a polite greeting\n\n**Transcript (French):**\n\nA: Bonjour, madame.\n\nB: Bonjour !\n\nA: Comment allez-vous ?\n\nB: Très bien, merci. Et vous ?\n\nA: Ça va bien, merci. Au revoir !\n\nB: Bonne journée !\n\n**English meaning:** Hello, madam. / How are you? / Very well, thank you. And you? / I'm fine, thank you. Goodbye! / Have a good day!\n\n**Listen for:** the greeting, polite question, returned question and farewell. If audio is unavailable, use this transcript; the activity remains usable offline.`,
      `## 2. Check what you heard\n\n1. Is the exchange polite or familiar? **Polite.**\n2. What does B say after *Très bien, merci*? **Et vous ?**\n3. Which phrase closes the interaction? **Bonne journée !**\n\n**Compare with English:** Both languages use a greeting, a well-being question and a farewell. The French *vous* form signals a polite or plural exchange.`,
      `## 3. Friends meet\n\n**Transcript (French):**\n\nA: Salut, Emma !\n\nB: Salut, Lucas ! Ça va ?\n\nA: Oui, ça va bien. Et toi ?\n\nB: Très bien, merci. À bientôt !\n\nA: À plus !\n\n**English meaning:** Hi, Emma! / Hi, Lucas! How's it going? / Yes, I'm fine. And you? / Very well, thanks. See you soon! / See you!\n\n**Quick check:** Are they friends? **Yes.** Is the language formal? **No, it is familiar.** Which farewell is informal? **À plus !**`,
    ],
    advanced: [
      `## Advanced listening focus\n\nRead or replay both dialogues without looking at the English meaning. Identify:\n\n- which dialogue is polite and which is familiar;\n- the words that signal a farewell;\n- expressions repeated in both conversations.\n\n**Compare with English:** English “How are you?” can be used in both formal and informal situations. In French, *Comment allez-vous ?* versus *Ça va ?* helps signal the relationship.\n\n**Offline note:** These are transcripts, not bundled audio recordings. Audio can be added later without changing the text-based exercise.`,
    ],
  },
  speak: {
    ai: "roleplay",
    basic: [
      `## 1. Say the expressions aloud\n\n- *Bonjour !*\n- *Bonsoir !*\n- *Salut !*\n- *Ça va ?*\n- *Ça va bien, merci.*\n- *Au revoir !*\n\nUse the built-in listen control where available, then repeat each expression.\n\n**Compare with English:** French *u* in *salut* is not the same vowel as English “you”. Keep the tongue high while rounding your lips.`,
      `## 2. Choose and say a response\n\nSay a suitable response aloud:\n\n1. Someone says *Bonjour !* → **Bonjour !**\n2. Someone asks *Ça va ?* → **Ça va bien, merci.**\n3. A friend says *Salut !* → **Salut !**\n4. Someone says *Au revoir, bonne journée !* → **Merci, à vous aussi !**\n\nYou can practise without a microphone. The app does not record or score your pronunciation.`,
      `## 3. Mini roleplay: a new neighbour\n\nSay a polite greeting, ask a polite well-being question, give a short answer, return the question and say goodbye.\n\n**Model:**\n\nBonjour, madame.\n\nComment allez-vous ?\n\nTrès bien, merci. Et vous ?\n\nÇa va bien, merci. Au revoir !\n\n**Basic completion:** Produce a short, understandable exchange. Accent perfection is not required.`,
    ],
    advanced: [
      `## Roleplay A — A friend\n\nUse *salut*, *ça va ?*, *et toi ?* and an informal farewell.\n\n## Roleplay B — A new neighbour\n\nUse *bonjour*, *vous*, *comment allez-vous ?* and a polite farewell.\n\n## Roleplay C — A shop\n\nEnter a shop, greet the shop assistant, thank them and leave politely.\n\n**Compare with English:** Choose the French expression based on the relationship and situation, not by translating “hello” or “goodbye” mechanically.`,
    ],
  },
  review: {
    ai: "assessment",
    basic: [
      `## Review question 1 of 5\n\nYou enter a small shop during the day. What do you say?\n\nA. *Au revoir !*\n\nB. *Bonjour !*\n\nC. *Bonne nuit !*`,
      `## Review question 2 of 5\n\nYou greet someone in the evening. What is the suitable greeting?\n\nA. *Bonsoir !*\n\nB. *Bonne journée !*\n\nC. *Au revoir !*`,
      `## Review question 3 of 5\n\nYou greet a friend informally. Which expression fits best?\n\nA. *Comment allez-vous ?*\n\nB. *Salut !*\n\nC. *Bonne nuit !*`,
      `## Review question 4 of 5\n\nYou ask a neighbour politely how they are. Which question is suitable?\n\nA. *Ça va ?*\n\nB. *Et toi ?*\n\nC. *Comment allez-vous ?*`,
      `## Review question 5 of 5\n\nYou are leaving a shop during the day. Which farewell is natural?\n\nA. *Au revoir, bonne journée !*\n\nB. *Bonsoir !*\n\nC. *Bonjour !*`,
      `## Check your answers\n\n1. **B — Bonjour !**\n2. **A — Bonsoir !**\n3. **B — Salut !**\n4. **C — Comment allez-vous ?**\n5. **A — Au revoir, bonne journée !**\n\nA result of 4/5 is a good Basic review. If you missed one, revisit the related activity.\n\n**Compare with English:** English “you” does not show the same familiar/polite distinction, so use the situation—not a word-for-word translation—to choose the French form.`,
    ],
    advanced: [
      `## Advanced review — choose the best expression\n\n1. You greet a friend. **Salut !**\n2. You greet a neighbour politely. **Bonjour, madame.**\n3. You leave a shop during the day. **Bonne journée !**\n4. Complete: *Comment ___-vous ?* **allez**\n5. True or false: *Vous* is only formal. **False — it is also plural.**\n6. You enter a restaurant at 19:00. **Bonsoir !**, not *Bonne nuit !*\n\n**Challenge:** Explain in English why each answer fits the situation, then create one new example of your own.`,
    ],
  },
  practice: {
    ai: "writing",
    basic: [
      `## 1. Complete the expressions\n\n1. Bon____ !\n2. Au re____ !\n3. À de____ !\n4. Ça va bien, mer____.\n5. Et ____ ? (polite)\n\n**Answers:** Bonjour; Au revoir; À demain; merci; vous.`,
      `## 2. Choose a suitable expression\n\n1. Greet someone politely during the day. **Bonjour !**\n2. Say goodbye to a friend. **Salut !** or **À plus !**\n3. Greet someone in the evening. **Bonsoir !**\n4. Leave a shop during the day. **Au revoir, bonne journée !**\n\n**Compare with English:** English uses “How are you?” in both familiar and polite situations. In French, choose the expression that matches the relationship.`,
      `## 3. Write a short exchange\n\nWrite 4–6 lines between two people. Include a greeting, a question about well-being, an answer, a returned question or a farewell.\n\n**Model answer:**\n\nA: Bonjour ! Comment allez-vous ?\n\nB: Très bien, merci. Et vous ?\n\nA: Ça va bien, merci. Au revoir !\n\nB: Bonne journée !\n\n**Self-check:** Did you use a greeting? Did you choose *tu* or *vous* consistently? Did you include a suitable farewell?`,
    ],
    advanced: [
      `## 1. Write two versions\n\nWrite two short conversations about the same situation: first, meeting a friend; second, meeting a neighbour you do not know well. Use different expressions to show the relationship.\n\n**Model distinction:**\n\nFriend: *Salut ! Ça va ? Et toi ?*\n\nNeighbour: *Bonjour, madame. Comment allez-vous ? Et vous ?*`,
      `## 2. Correct the errors\n\n1. *Comment va vous ?* → **Comment allez-vous ?**\n2. *Bonne nuit, madame !* (entering a restaurant at 19:00) → **Bonsoir, madame !**\n3. *Et toi ?* (in a polite exchange) → **Et vous ?**\n4. *Au revoir !* (as the opening greeting) → **Bonjour !**\n\nExplain why each correction fits the situation.`,
    ],
  },
};


type WriteExerciseData =
  | { id: string; kind: "choice"; prompt: string; choices: string[]; answer: number; explanation: string }
  | { id: string; kind: "typed"; prompt: string; answer: string; explanation: string }
  | { id: string; kind: "open"; prompt: string; sample: string; explanation: string };

const WRITE_BASIC: WriteExerciseData[] = [
  { id: "a1-u01-l01-write-basic-01", kind: "choice", prompt: "You enter a shop during the day. Choose the greeting.", choices: ["Au revoir !", "Bonjour !", "Bonne nuit !"], answer: 1, explanation: "Bonjour is the natural daytime greeting." },
  { id: "a1-u01-l01-write-basic-02", kind: "typed", prompt: "Complete the polite question: Comment ____-vous ?", answer: "allez", explanation: "The complete expression is Comment allez-vous ?" },
  { id: "a1-u01-l01-write-basic-03", kind: "choice", prompt: "You are leaving a shop during the day. Choose a suitable farewell.", choices: ["Bonsoir !", "Bonjour !", "Bonne journée !"], answer: 2, explanation: "Bonne journée is a common daytime farewell." },
  { id: "a1-u01-l01-write-basic-04-fixed", kind: "choice", prompt: "A friend says “Salut !”. What is a natural reply?", choices: ["Salut !", "Comment allez-vous ?", "Bonne nuit !"], answer: 0, explanation: "Salut is an informal greeting, so it is natural to reply with Salut." },
];

const WRITE_ADVANCED: WriteExerciseData[] = [
  { id: "a1-u01-l01-write-advanced-01-fixed", kind: "choice", prompt: "Choose the consistent informal exchange.", choices: ["Salut ! — Ça va ? — Et toi ?", "Bonjour, madame. — Ça va ? — Et toi ?", "Salut ! — Comment allez-vous ? — Et vous ?"], answer: 0, explanation: "A familiar exchange uses informal forms such as Ça va ? and Et toi ?" },
  { id: "a1-u01-l01-write-advanced-02-fixed", kind: "choice", prompt: "Choose the consistent polite exchange.", choices: ["Salut ! — Comment vas-tu ? — Et toi ?", "Bonjour, madame. — Comment allez-vous ? — Et vous ?", "Bonjour ! — Ça va ? — Et toi ?"], answer: 1, explanation: "A polite exchange consistently uses vous forms." },
  { id: "a1-u01-l01-write-advanced-03", kind: "typed", prompt: "Correct this question: Comment va vous ?", answer: "Comment allez-vous ?", explanation: "Use the correct inversion: allez-vous." },
  { id: "a1-u01-l01-write-advanced-04", kind: "choice", prompt: "You enter a restaurant in the evening. Which greeting is appropriate?", choices: ["Bonne nuit !", "Bonsoir !", "Bonne soirée !"], answer: 1, explanation: "Bonsoir is the greeting; Bonne soirée is generally a farewell." },
  { id: "a1-u01-l01-write-advanced-05", kind: "typed", prompt: "Complete the evening farewell: Bonne ______ !", answer: "soirée", explanation: "Bonne soirée is a natural way to wish someone a pleasant evening when leaving." },
  { id: "a1-u01-l01-write-advanced-06", kind: "choice", prompt: "Which expression is normally used before someone goes to sleep?", choices: ["Bonsoir !", "Bonne nuit !", "Bonne journée !"], answer: 1, explanation: "Bonne nuit is generally used at bedtime, not as the normal evening greeting." },
];

function WriteExercise({ item, unit, section, index }: { item: WriteExerciseData; unit: Unit; section: Section; index: number }) {
  const saved = useLearner((p) => p.course.answers[item.id]);
  const [picked, setPicked] = useState<number | null>(null);
  const [value, setValue] = useState("");
  const [checked, setChecked] = useState(false);
  const [result, setResult] = useState<boolean | null>(null);
  const submit = (correct: boolean) => {
    setResult(correct);
    setChecked(true);
    progressRepository.answer(unit, section, item.id, correct);
  };
  return (
    <Card>
      <p className="text-xs font-semibold uppercase tracking-wide text-muted">{t("Write practice")} · {index + 1}</p>
      <h3 className="mt-2 font-semibold">{item.prompt}</h3>
      {item.kind === "choice" ? (
        <div className="mt-3 grid gap-2">
          {item.choices.map((choice, i) => (
            <Button key={choice} type="button" variant={picked === i ? (i === item.answer ? "success" : "danger") : "secondary"} className="h-auto min-h-11 w-full justify-start whitespace-normal text-start" onClick={() => { setPicked(i); submit(i === item.answer); }}>
              <span className="grid gap-1">
                {choice.split(" — ").map((line, lineIndex) => <span key={lineIndex} className="block">{line}</span>)}
              </span>
            </Button>
          ))}
        </div>
      ) : item.kind === "typed" ? (
        <div className="mt-3 grid gap-2">
          <input value={value} onChange={(e) => { setValue(e.target.value); setChecked(false); setResult(null); }} onKeyDown={(e) => { if (e.key === "Enter" && value.trim()) submit(matchesKey(value, item.answer)); }} readOnly={checked} dir="auto" autoCapitalize="off" autoCorrect="off" spellCheck={false} aria-label={t("Your answer")} placeholder={t("Type your answer")} className="h-11 w-full rounded-md border border-line bg-paper px-3" />
          {!checked ? <Button type="button" variant="secondary" disabled={!value.trim()} onClick={() => submit(matchesKey(value, item.answer))}>{t("Check answer")}</Button> : null}
        </div>
      ) : (
        <div className="mt-3 grid gap-2">
          <textarea value={value} onChange={(e) => { setValue(e.target.value); setChecked(false); setResult(null); }} rows={5} dir="auto" aria-label={t("Your answer")} placeholder={t("Write your answer here")} className="w-full rounded-md border border-line bg-paper p-3" />
          {!checked ? <Button type="button" variant="secondary" disabled={!value.trim()} onClick={() => setChecked(true)}>{t("Show model answer")}</Button> : null}
          {checked ? (
            <div className="grid gap-2">
              <p className="rounded-md bg-paper p-3 text-sm whitespace-pre-line">{item.sample}</p>
              <p className="text-sm text-muted">{item.explanation}</p>
              <div className="flex flex-wrap gap-2">
                <Button type="button" size="sm" variant="success" onClick={() => submit(true)}>{t("I completed it")}</Button>
                <Button type="button" size="sm" variant="secondary" onClick={() => submit(false)}>{t("I need more practice")}</Button>
              </div>
            </div>
          ) : null}
        </div>
      )}
      {checked && item.kind !== "open" ? (
        <div role="status" className="mt-3 rounded-md bg-paper p-3 text-sm">
          <p className={result ? "font-semibold text-ok" : "font-semibold text-danger"}>{result ? t("Correct!") : t("Try again and compare with the answer.")}</p>
          <p className="mt-1">{item.kind === "choice" ? item.choices[item.answer] : item.answer}</p>
          <p className="mt-1 text-muted">{item.explanation}</p>
          {item.kind === "typed" && !result ? <Button type="button" size="sm" variant="secondary" className="mt-2" onClick={() => { setChecked(false); setResult(null); }}>{t("Try again")}</Button> : null}
        </div>
      ) : null}
      {item.kind === "open" && result !== null ? <p role="status" className="mt-2 text-sm text-muted">{result ? t("Answer saved as completed.") : t("Saved for more practice.")}</p> : null}
      {saved ? <p className="mt-2 text-xs text-muted">{saved.correct ? t("Previously completed") : t("Previously attempted")}</p> : null}
    </Card>
  );
}

function stageKey(sectionId: string, activity: Activity, stage: "basic" | "advanced") {
  return `${sectionId}/${activity}/${stage}`;
}

export function A1LessonStages({ course, unit, section, activity, done, context, onBack }: StageProps) {
  const content = CONTENT[activity];
  const basicRecord = useLearner((p) => p.course.activities[stageKey(section.id, activity, "basic")]);
  const advancedRecord = useLearner((p) => p.course.activities[stageKey(section.id, activity, "advanced")]);
  const basicDone = done || basicRecord?.status === "completed";
  const advancedDone = advancedRecord?.status === "completed";
  const [view, setView] = useState<"basic" | "choices" | "advanced">(basicDone ? "choices" : "basic");
  const [index, setIndex] = useState(0);

  useEffect(() => { setIndex(0); }, [view]);
  useEffect(() => { window.scrollTo(0, 0); }, [index, view]);

  const writeSlides = view === "basic" ? WRITE_BASIC : WRITE_ADVANCED;
  const slides = activity === "practice" ? writeSlides : view === "basic" ? content.basic : content.advanced;
  const last = index === slides.length - 1;
  const title = view === "advanced" ? `${t(ACTIVITY_LABEL[activity])} · ${t("Advanced")}` : `${t(ACTIVITY_LABEL[activity])} · ${t("Basic")}`;

  if (view === "choices") {
    return (
      <section aria-label={title} className="grid gap-4">
        <Card className="border border-ok/30">
          <p className="text-xs font-semibold uppercase tracking-wide text-ok">{t("Basic completed")}</p>
          <button type="button" className="mt-1 w-full text-start" onClick={() => setView("basic")} aria-label={t("Open Basic again")}>
            <span className="block text-xl font-semibold">{t("Basic")}</span>
            <span className="mt-1 block text-sm text-muted">{t("Revisit the essential part of this activity.")}</span>
          </button>
          <div className="mt-4 grid grid-cols-2 gap-2">
            <div className="min-w-0">
              <Button className="w-full" variant="secondary" onClick={() => setView("advanced")}>
                <span className="truncate">{advancedDone ? t("Review Advanced") : t("Explore Advanced")}</span>
              </Button>
              {advancedDone ? <p className="mt-1 text-center text-xs font-semibold text-ok">✓ {t("Advanced completed")}</p> : null}
            </div>
            <div className="min-w-0">
              <PracticeWithAI compact activity={content.ai} only={[content.ai]} context={() => ({ ...context(), question: `I have completed the Basic ${ACTIVITY_LABEL[activity]} stage for French A1 greetings. Give me one short, activity-specific challenge at a time. Compare French with English, explain in simple English, and wait for my answer before giving feedback.` })} />
            </div>
          </div>
        </Card>
      </section>
    );
  }

  return (
    <section aria-label={title}>
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-accent">{view === "basic" ? t("Basic · essential") : t("Advanced · optional")}</p>
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        <span className="shrink-0 text-xs font-semibold tabular-nums text-muted">{index + 1}/{slides.length}</span>
      </div>
      <div className="mb-4 h-2.5 overflow-hidden rounded-full bg-accent/15" role="progressbar" aria-label={t("Slide progress")} aria-valuemin={0} aria-valuemax={slides.length} aria-valuenow={index + 1}>
        <div className="h-full rounded-full bg-ok transition-[width]" style={{ width: `${((index + 1) / slides.length) * 100}%` }} />
      </div>
      <div key={`${view}-${index}`} className="slide-in min-h-40">
        {activity === "practice" ? (
          <WriteExercise item={writeSlides[index]!} unit={unit} section={section} index={index} />
        ) : (
          <Card><MarkdownContent text={slides[index] as string ?? ""} lang={course.target} /></Card>
        )}
      </div>
      {last ? (
        <div className="mt-4 grid gap-3">
          {view === "basic" ? (
            <Button size="lg" className="w-full" onClick={() => {
              progressRepository.complete(unit, section, activity);
              progressRepository.completeStage(unit, section, activity, "basic");
              setView("choices");
            }}>{t("Complete Basic")}</Button>
          ) : (
            <>
              <Button size="lg" className="w-full" onClick={() => {
                progressRepository.completeStage(unit, section, activity, "advanced");
                setView("choices");
              }}>{t("Complete Advanced")}</Button>
              <Card>
                <h3 className="font-semibold">{t("Want extra practice?")}</h3>
                <p className="mt-1 text-sm text-muted">{t("Optional online practice with your own ChatGPT account.")}</p>
                <PracticeWithAI compact activity={content.ai} context={() => ({ ...context(), question: `I have completed the optional Advanced ${ACTIVITY_LABEL[activity]} stage for French A1 greetings. Give me one short, activity-specific challenge at a time. Compare French with English, explain in simple English, and wait for my answer before giving feedback.` })} only={[content.ai]} />
              </Card>
            </>
          )}
        </div>
      ) : (
        <div className="mt-5 flex gap-2">
          <Button variant="secondary" className="flex-1" disabled={index === 0 && !onBack} onClick={() => index > 0 ? setIndex((n) => Math.max(0, n - 1)) : onBack?.()}><ArrowLeft className="size-4" />{t("Back")}</Button>
          <Button className="flex-1" onClick={() => setIndex((n) => Math.min(slides.length - 1, n + 1))}>{t("Continue")}<ArrowRight className="size-4" /></Button>
        </div>
      )}
      {view === "advanced" ? <Button variant="ghost" className="mt-2 w-full" onClick={() => setView("choices")}>{t("Exit Advanced")}</Button> : null}
    </section>
  );
}

const ACTIVITY_LABEL: Record<StageProps["activity"], string> = {
  learn: "Learning", listen: "Listening", speak: "Speaking", practice: "Writing", review: "Review",
};

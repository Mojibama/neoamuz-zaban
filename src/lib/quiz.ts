import { verbById, verbsInLesson, type Verb } from "@/data/verbs";

export type Question = {
  key: string;
  verbId: string;
  prompt: string;
  hint: string;
  choices: string[];
  answer: number;
  pron: string;
};

type Form = {
  key: string;
  verbId: string;
  prompt: string;
  hint: string;
  answer: string;
  pron: string;
};

function shuffle<T>(items: T[]) {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    const current = next[index] as T;
    next[index] = next[swap] as T;
    next[swap] = current;
  }
  return next;
}

function formsOf(list: Verb[], only: Set<string> | null) {
  const forms: Form[] = [];
  for (const verb of list) {
    for (const row of verb.present) {
      const key = `${verb.id}|${row.person}`;
      if (only && !only.has(key)) continue;
      forms.push({
        key,
        verbId: verb.id,
        prompt: row.base,
        hint: verb.infinitive,
        answer: row.target,
        pron: row.pronunciation,
      });
    }
    const extras = [
      { tag: "past", row: verb.past },
      { tag: "future", row: verb.future },
    ];
    for (const extra of extras) {
      const key = `${verb.id}|${extra.tag}`;
      if (only && !only.has(key)) continue;
      forms.push({
        key,
        verbId: verb.id,
        prompt: extra.row.base,
        hint: verb.infinitive,
        answer: extra.row.target,
        pron: extra.row.pronunciation,
      });
    }
  }
  return forms;
}

export function sourceVerbs(lesson: number, verbId: string) {
  if (verbId && verbById.has(verbId)) {
    const verb = verbById.get(verbId);
    return verb ? [verb] : [];
  }
  if (lesson) return verbsInLesson(lesson);
  return [...verbById.values()];
}

export function buildVerbQuestions(source: Verb[], bank: Verb[], only: string[] | null, count = 8) {
  const allowed = only ? new Set(only) : null;
  const prompts = shuffle(formsOf(source, allowed));
  const answers = formsOf(bank, null).map((form) => form.answer);
  const questions: Question[] = [];

  for (const form of prompts) {
    const distractors = shuffle(
      [...new Set(answers.filter((answer) => answer.toLowerCase() !== form.answer.toLowerCase()))],
    ).slice(0, 3);
    if (distractors.length < 3) continue;
    const choices = shuffle([form.answer, ...distractors]);
    questions.push({
      key: form.key,
      verbId: form.verbId,
      prompt: form.prompt,
      hint: form.hint,
      choices,
      answer: choices.indexOf(form.answer),
      pron: form.pron,
    });
    if (questions.length >= count) break;
  }
  return questions;
}

export function buildPhraseQuestions(
  items: { id: string; target: string; base: string; pron: string }[],
  count = 8,
): Question[] {
  const prompts = shuffle(items);
  const questions: Question[] = [];
  for (const item of prompts) {
    const distractors = shuffle(items.filter((other) => other.id !== item.id))
      .slice(0, 3)
      .map((other) => other.target);
    if (distractors.length < 3) continue;
    const choices = shuffle([item.target, ...distractors]);
    questions.push({
      key: item.id,
      verbId: item.id,
      prompt: item.base,
      hint: "Everyday phrase",
      choices,
      answer: choices.indexOf(item.target),
      pron: item.pron,
    });
    if (questions.length >= count) break;
  }
  return questions;
}

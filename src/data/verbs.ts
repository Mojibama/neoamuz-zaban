import { verbData as raw } from "@/legacy";
import { courseVerbs } from "./course";

export type Conjugation = {
  target: string;
  pronunciation: string;
  base: string;
};

export type PresentForm = Conjugation & {
  person: string;
  pronoun: string;
};

export type Verb = {
  id: string;
  number: number;
  infinitive: string;
  meaning: string;
  pronunciation: string;
  lesson: number;
  regularEr: boolean;
  present: PresentForm[];
  past: Conjugation;
  future: Conjugation;
  sentence: Conjugation;
  tips: string[];
};

export type Lesson = {
  id: number;
  title: string;
  verbIds: string[];
};

function decode(value: string) {
  return value
    .replace(/"/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&/g, "&")
    .replace(/</g, "<")
    .replace(/>/g, ">");
}

export const lessons: Lesson[] = raw.lessons;
export const grammarNotes: string[] = raw.notes.map(decode);

export const verbs: Verb[] = raw.verbs.map((verb) => ({
  ...verb,
  tips: verb.tips.map(decode),
}));

const persons = [["1s", "je"], ["2s", "tu"], ["3s", "il/elle"], ["1p", "nous"], ["2p", "vous"], ["3p", "ils/elles"]];
for (const item of courseVerbs) {
  if (verbs.some((verb) => verb.id === item.id)) continue;
  verbs.push({
    ...item,
    number: verbs.length + 1,
    lesson: 0,
    regularEr: false,
    tips: [],
    present: item.present.map((form, i) => ({ ...form, person: persons[i]?.[0] ?? "", pronoun: persons[i]?.[1] ?? "" })),
  });
}

export const verbById = new Map(verbs.map((verb) => [verb.id, verb]));

export const lessonBlurb: Record<number, string> = {
  1: "être, avoir, aller, faire, dire — the verbs almost every sentence leans on.",
  2: "One pattern, five verbs. Learn the -er endings once and you can use all of them.",
  3: "Things people do all day: spend time, think, ask, see, believe.",
  4: "Can, want, must, and the two ways French says “to know”.",
  5: "Coming, leaving, taking, understanding, putting — movement and handling.",
};

export function lessonById(id: number) {
  return lessons.find((lesson) => lesson.id === id);
}

export function verbsInLesson(id: number) {
  const lesson = lessonById(id);
  if (!lesson) return verbs;
  return lesson.verbIds
    .map((verbId) => verbById.get(verbId))
    .filter((verb): verb is Verb => Boolean(verb));
}

export { pronunciationKey } from "@/legacy";

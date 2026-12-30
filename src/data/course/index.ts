import source from "@/courses/en-fr-a1.json";
import type { Course } from "@/core/course/types";

type Form = { target: string; pronunciation: string; base: string };
export type CourseVerb = {
  id: string; infinitive: string; meaning: string; pronunciation: string;
  present: Form[]; past: Form; future: Form; sentence: Form;
};
export type QuizItem = { q: string; choices: string[]; answer: number };
export type CourseLesson = {
  id: string; level: string; title: string; summary: string; video: string;
  reading?: { title: string; paragraphs: { target: string; base: string }[] };
  words?: { target: string; base: string }[]; verbs?: CourseVerb[];
  grammar: { heading: string; text: string; examples: { target: string; base: string }[]; table?: { head: string[]; rows: string[][] } }[];
  drill?: { q: string; a: string }[];
  conversation?: { title: string; lines: { speaker: string; name: string; target: string; pron: string; base: string }[] };
  quiz: QuizItem[];
};

const raw = source as unknown as Course;
const sections = raw.units.flatMap((unit) => unit.sections.map((section) => ({ unit, section })));
const fallbackQuestion = (phrases: { target: string; source?: string }[], id: string): QuizItem => {
  const first = phrases.find((p) => p.source);
  const options = [...new Set([first?.source ?? "", ...phrases.filter((p) => p.source && p !== first).map((p) => p.source!)])].slice(0, 4);
  while (options.length < 2) options.push(options.length ? "I don't know." : "Hello.");
  return { q: `Choose the meaning of: ${first?.target ?? id}`, choices: options, answer: Math.max(0, options.indexOf(first?.source ?? options[0]!)) };
};

export const course: CourseLesson[] = sections.map(({ unit, section }) => {
  const phrases = section.phrases.map((p) => ({ target: p.target, base: p.source ?? "" }));
  const choiceItems = section.exercises.filter((e) => e.type === "choice").map((e) => ({ q: e.prompt, choices: e.choices, answer: e.correct }));
  const quiz = choiceItems.length ? choiceItems : [fallbackQuestion(section.phrases, section.id)];
  const dialogue = section.dialogue.map((line) => ({
    speaker: line.speaker, name: line.speaker, target: line.text, pron: "",
    base: section.phrases.find((p) => p.target === line.text)?.source ?? "",
  }));
  return {
    id: section.lessons[0] ?? section.id, level: raw.level, title: section.title,
    summary: section.goals[0] ?? section.task, video: "",
    reading: { title: section.title, paragraphs: phrases.slice(0, 4) },
    words: phrases,
    grammar: [{ heading: section.title, text: section.note, examples: phrases.slice(0, 5) }],
    drill: section.exercises.map((e) => ({ q: e.prompt, a: e.answer })),
    conversation: { title: section.title, lines: dialogue },
    quiz,
  };
});

export const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
export const OPEN_LEVELS = ["A1"];
export const PASS = 70;
export const isOpen = (level: string) => OPEN_LEVELS.includes(level);
export const lessonsOf = (level: string) => course.filter((lesson) => lesson.level === level);
export const courseVerbs: CourseVerb[] = [];
export const verbIdsOf = (lesson: CourseLesson) => (lesson.verbs ?? []).map((verb) => verb.id);
export const lessonOfVerb = (id: string) => course.find((lesson) => verbIdsOf(lesson).includes(id));
export type ExamQuestion = QuizItem & { key: string };
export const questionByKey = (key: string): ExamQuestion | undefined => {
  const [id, n] = key.split(":");
  const item = course.find((lesson) => lesson.id === id)?.quiz[Number(n)];
  return item ? { ...item, key } : undefined;
};
export const lessonQuestions = (lesson: CourseLesson): ExamQuestion[] => lesson.quiz.map((item, i) => ({ ...item, key: `${lesson.id}:${i}` }));
export function examLessons(level: string, kind: string) {
  const all = lessonsOf(level);
  return kind === "mid" ? all.slice(0, Math.ceil(all.length / 2)) : all;
}
export function buildExam(level: string, kind: string): ExamQuestion[] {
  const list = examLessons(level, kind);
  const each = Math.ceil((kind === "mid" ? 10 : 20) / Math.max(1, list.length));
  const shuffle = <T,>(items: T[]) => [...items].sort(() => Math.random() - 0.5);
  return shuffle(list.flatMap((lesson) => shuffle(lessonQuestions(lesson)).slice(0, each)));
}
export const partsOf = (lesson: CourseLesson) =>
  (["reading", "grammar", "conversation", "quiz"] as const).filter((part) => Boolean(lesson[part]));

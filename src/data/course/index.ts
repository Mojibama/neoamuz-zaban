import { courseData as data } from "@/legacy";

type Form = { target: string; pronunciation: string; base: string };
export type CourseVerb = {
  id: string;
  infinitive: string;
  meaning: string;
  pronunciation: string;
  present: Form[];
  past: Form;
  future: Form;
  sentence: Form;
};
export type QuizItem = { q: string; choices: string[]; answer: number };
export type CourseLesson = {
  id: string;
  level: string;
  title: string;
  summary: string;
  video: string;
  reading?: { title: string; paragraphs: { target: string; base: string }[] };
  words?: { target: string; base: string }[];
  verbs?: CourseVerb[];
  grammar: { heading: string; text: string; examples: { target: string; base: string }[]; table?: { head: string[]; rows: string[][] } }[];
  drill?: { q: string; a: string }[];
  conversation?: { title: string; lines: { speaker: string; name: string; target: string; pron: string; base: string }[] };
  quiz: QuizItem[];
};

export const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
export const course = data.lessons as unknown as CourseLesson[];
export const courseVerbs = course.flatMap((lesson) => lesson.verbs ?? []);
export const lessonsOf = (level: string) => course.filter((l) => l.level === level);
export const PASS = 70;
/** Only these levels are available for now. */
export const OPEN_LEVELS = ["A1", "A2"];
export const isOpen = (level: string) => OPEN_LEVELS.includes(level);

// The first A1 lessons reuse the app's original five-verb sets.
const originalVerbs: Record<string, string[]> = {
  "a1-1": ["etre", "avoir", "aller", "faire", "dire"],
  "a1-2": ["passer", "penser", "demander", "voir", "croire"],
  "a1-3": ["pouvoir", "vouloir", "devoir", "savoir", "connaitre"],
  "a1-4": ["venir", "partir", "prendre", "comprendre", "mettre"],
  "a1-5": ["parler", "aimer", "donner", "trouver", "manger"],
};
export const verbIdsOf = (lesson: CourseLesson) => originalVerbs[lesson.id] ?? (lesson.verbs ?? []).map((v) => v.id);
export const lessonOfVerb = (id: string) => course.find((l) => verbIdsOf(l).includes(id));

export type ExamQuestion = QuizItem & { key: string };
export const questionByKey = (key: string): ExamQuestion | undefined => {
  const [id, n] = key.split(":");
  const item = course.find((l) => l.id === id)?.quiz[Number(n)];
  return item ? { ...item, key } : undefined;
};
export const lessonQuestions = (lesson: CourseLesson): ExamQuestion[] =>
  lesson.quiz.map((item, i) => ({ ...item, key: `${lesson.id}:${i}` }));

/** Midterm covers the first half of a level, the final covers all of it. */
export function examLessons(level: string, kind: string) {
  const all = lessonsOf(level);
  return kind === "mid" ? all.slice(0, Math.ceil(all.length / 2)) : all;
}
export function buildExam(level: string, kind: string): ExamQuestion[] {
  const list = examLessons(level, kind);
  const each = Math.ceil((kind === "mid" ? 10 : 20) / Math.max(1, list.length));
  const shuffle = <T,>(items: T[]) => [...items].sort(() => Math.random() - 0.5);
  return shuffle(list.flatMap((l) => shuffle(lessonQuestions(l)).slice(0, each)));
}

/** The parts a lesson actually has, in order. */
export const partsOf = (lesson: CourseLesson) =>
  (["reading", "grammar", "conversation", "quiz"] as const).filter(
    (part) => part === "grammar" || part === "quiz" || Boolean(lesson[part]),
  );

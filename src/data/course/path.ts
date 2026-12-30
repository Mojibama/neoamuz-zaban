import source from "@/courses/en-fr-a1.json";
import { config } from "@/config/language-pair";
import type { Course } from "@/core/course/types";
import type { ExamQuestion } from "./index";

export type Phrase = { target: string; base: string };
export type PathTopic = {
  id: string; title: string; head: string[]; rows: string[][]; compare: string; note: string;
  sentences: Phrase[]; pairs: [string, string][];
  questions: { q: string; choices: string[]; answer: number }[];
};
export type PathUnit = {
  title: string; base: string; lessons: string[]; videos: string[]; steps: PathTopic[];
  words: [string, string][];
  talks: { title: string; prompt: string; lines: ({ speaker: string } & Phrase)[] }[];
  readings: { title: string; prompt?: string; paragraphs: Phrase[] }[];
};
export type NodeKind = "words" | "practice" | "talk" | "read" | "check";
export type PathNode = { id: string; kind: NodeKind; title: string; unit: number; topics?: PathTopic[] };

const course = source as unknown as Course;
const fallbackQuestion = (phrases: Phrase[], title: string) => {
  const first = phrases[0] ?? { target: "Bonjour.", base: "Hello." };
  const choices = [...new Set([first.base, ...phrases.slice(1).map((p) => p.base)])].filter(Boolean).slice(0, 4);
  while (choices.length < 2) choices.push("I don't know.");
  return { q: `In “${title}”, what does “${first.target}” mean?`, choices, answer: Math.max(0, choices.indexOf(first.base)) };
};
const asTopic = (section: Course["units"][number]["sections"][number]): PathTopic => {
  const sentences = section.phrases.map((p) => ({ target: p.target, base: p.source ?? "" })).filter((p) => p.base);
  const authored = section.exercises.filter((e) => e.type === "choice").map((e) => ({ q: e.prompt, choices: e.choices, answer: e.correct }));
  return {
    id: section.id, title: section.title, head: [section.title], rows: [], compare: section.note, note: section.note,
    sentences, pairs: sentences.slice(0, 8).map((p) => [p.target, p.base] as [string, string]),
    questions: authored.length ? authored : [fallbackQuestion(sentences, section.title)],
  };
};
export const units: PathUnit[] = course.units.map((unit) => ({
  title: unit.title, base: unit.outcome, lessons: unit.sections.flatMap((s) => s.lessons), videos: [],
  steps: unit.sections.map(asTopic),
  words: unit.sections.flatMap((s) => s.phrases).filter((p) => p.source).map((p) => [p.target, p.source!] as [string, string]),
  talks: unit.sections.map((section) => ({ title: section.title, prompt: section.task, lines: section.dialogue.map((line) => ({
    speaker: line.speaker, target: line.text, base: section.phrases.find((p) => p.target === line.text)?.source ?? "",
  })) })),
  readings: unit.sections.map((section) => ({ title: section.title, prompt: section.task, paragraphs: section.phrases.slice(0, 4).map((p) => ({ target: p.target, base: p.source ?? "" })).filter((p) => p.base) })),
}));
const labels = config.target.labels;
export const nodes: PathNode[] = units.flatMap((unit, i): PathNode[] => {
  const half = Math.ceil(unit.steps.length / 2);
  const practice = (k: number): PathNode => ({ id: `a1-u${i + 1}-x${k + 1}`, kind: "practice", title: `${labels.exercises} ${k + 1}`, unit: i, topics: k ? unit.steps.slice(half) : unit.steps.slice(0, half) });
  return [practice(0), { id: `a1-u${i + 1}-words`, kind: "words", title: labels.words, unit: i }, practice(1), { id: `a1-u${i + 1}-talk`, kind: "talk", title: labels.talk, unit: i }, { id: `a1-u${i + 1}-read`, kind: "read", title: labels.read, unit: i }, { id: `a1-u${i + 1}-check`, kind: "check", title: labels.check, unit: i }];
});
export type Exercise =
  | { kind: "words" } | { kind: "talk"; index: number } | { kind: "read"; index: number }
  | { kind: "choice"; q: ExamQuestion } | { kind: "build"; target: string; base: string; tiles: string[] }
  | { kind: "listen"; target: string; answer: string; choices: string[] } | { kind: "match"; pairs: [string, string][] };
export const isCard = (e: Exercise) => e.kind === "words" || e.kind === "talk" || e.kind === "read";
export const shuffle = <T,>(items: T[]) => [...items].sort(() => Math.random() - 0.5);
export const tokens = (text: string) => text.replace(/\s*[?!.]+\s*$/g, "").replace(/,/g, "").split(/\s+/).filter(Boolean);
function build(s: Phrase, others: Phrase[]): Exercise {
  const own = tokens(s.target);
  const extra = shuffle([...new Set(others.flatMap((o) => tokens(o.target)))].filter((w) => !own.includes(w))).slice(0, 3);
  return { kind: "build", target: s.target, base: s.base, tiles: shuffle([...own, ...extra]) };
}
const choice = (key: string, q: PathTopic["questions"][number]): Exercise => {
  const order = shuffle(q.choices.map((_, i) => i));
  return { kind: "choice", q: { key, q: q.q, choices: order.map((i) => q.choices[i]!), answer: order.indexOf(q.answer) } };
};
function practiceExercises(topics: PathTopic[]): Exercise[] {
  const pair = topics.length > 1;
  const parts = topics.map((topic) => {
    const sentences = shuffle(topic.sentences);
    return {
      match: { kind: "match", pairs: topic.pairs.length >= 2 ? topic.pairs : [["bonjour", "hello"], ["merci", "thank you"]] } as Exercise,
      choices: shuffle(topic.questions.map((q, i) => choice(`${topic.id}:${i}`, q))).slice(0, pair ? 3 : 4),
      listens: sentences.slice(0, pair ? 1 : 2).map((s): Exercise => ({ kind: "listen", target: s.target, answer: s.base, choices: shuffle([s.base, ...shuffle(topic.sentences.filter((x) => x !== s)).slice(0, 2).map((x) => x.base)]) })),
      builds: sentences.slice(pair ? 1 : 0, 3).map((s) => build(s, topic.sentences)),
    };
  });
  return [...parts.map((p) => p.match), ...shuffle(parts.flatMap((p) => [...p.choices, ...p.listens])), ...shuffle(parts.flatMap((p) => p.builds))];
}
function checkpointExercises(unit: number): Exercise[] {
  const topics = units[unit]!.steps;
  const questions = shuffle(topics.flatMap((s) => s.questions.map((q, i) => choice(`${s.id}:${i}`, q)))).slice(0, 9);
  const all = topics.flatMap((s) => s.sentences);
  return shuffle([...questions, ...shuffle(all).slice(0, 3).map((s) => build(s, all))]);
}
export function nodeExercises(node: PathNode): Exercise[] {
  const unit = units[node.unit]!;
  if (node.topics) return practiceExercises(node.topics);
  if (node.kind === "words") {
    const matches = [unit.words.slice(0, 4), unit.words.slice(4, 8)]
      .filter((pairs) => pairs.length >= 2)
      .map((pairs) => ({ kind: "match" as const, pairs: pairs as [string, string][] }));
    return [{ kind: "words" }, ...matches];
  }
  if (node.kind === "talk") return unit.talks.map((_, index) => ({ kind: "talk", index }));
  if (node.kind === "read") return unit.readings.map((_, index) => ({ kind: "read", index }));
  return checkpointExercises(node.unit);
}

import { config, pathData } from "@/legacy";
import type { ExamQuestion } from "./index";

export type Phrase = { target: string; base: string };
/** One grammar topic of a unit: its explanation and the practice material for it. */
export type PathTopic = {
  id: string;
  title: string;
  head: string[];
  rows: string[][];
  compare: string;
  note: string;
  sentences: Phrase[];
  /** [target, base] */
  pairs: [string, string][];
  questions: { q: string; choices: string[]; answer: number }[];
};
export type PathUnit = {
  title: string;
  /** The unit title in the base language. */
  base: string;
  lessons: string[];
  videos: string[];
  steps: PathTopic[];
  words: [string, string][];
  talks: { title: string; prompt: string; lines: ({ speaker: string } & Phrase)[] }[];
  readings: { title: string; prompt?: string; paragraphs: Phrase[] }[];
};
export type NodeKind = "words" | "practice" | "talk" | "read" | "check";
export type PathNode = { id: string; kind: NodeKind; title: string; unit: number; topics?: PathTopic[] };

export const units = pathData as unknown as PathUnit[];
const { labels } = config.target;

/** Every stop on the road: exercises, words, more exercises, dialogues, readings, checkpoint. */
export const nodes: PathNode[] = units.flatMap((u, i): PathNode[] => {
  // The unit's topics are split over the two exercise stops.
  const half = Math.ceil(u.steps.length / 2);
  const practice = (k: number): PathNode => ({
    id: `u${i + 1}-x${k + 1}`,
    kind: "practice",
    title: `${labels.exercises} ${k + 1}`,
    unit: i,
    topics: k ? u.steps.slice(half) : u.steps.slice(0, half),
  });
  return [
    practice(0),
    { id: `u${i + 1}-words`, kind: "words", title: labels.words, unit: i },
    practice(1),
    { id: `u${i + 1}-talk`, kind: "talk", title: labels.talk, unit: i },
    { id: `u${i + 1}-read`, kind: "read", title: labels.read, unit: i },
    { id: `u${i + 1}-check`, kind: "check", title: labels.check, unit: i },
  ];
});

export type Exercise =
  | { kind: "words" }
  | { kind: "talk"; index: number }
  | { kind: "read"; index: number }
  | { kind: "choice"; q: ExamQuestion }
  | { kind: "build"; target: string; base: string; tiles: string[] }
  | { kind: "listen"; target: string; answer: string; choices: string[] }
  | { kind: "match"; pairs: [string, string][] };

/** Cards that only teach: they move the progress bar but are not scored. */
export const isCard = (e: Exercise) => e.kind === "words" || e.kind === "talk" || e.kind === "read";

export const shuffle = <T,>(items: T[]) => [...items].sort(() => Math.random() - 0.5);

/** Words of a sentence without the final punctuation. */
export const tokens = (text: string) =>
  text.replace(/\s*[?!.]+\s*$/g, "").replace(/,/g, "").split(/\s+/).filter(Boolean);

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
  // A group of two takes a little less from each topic than a single one does.
  const pair = topics.length > 1;
  const parts = topics.map((topic) => {
    const sentences = shuffle(topic.sentences);
    return {
      match: { kind: "match", pairs: topic.pairs } as Exercise,
      choices: shuffle(topic.questions.map((q, i) => choice(`${topic.id}:${i}`, q))).slice(0, pair ? 3 : 4),
      listens: sentences.slice(0, pair ? 1 : 2).map((s): Exercise => ({
        kind: "listen",
        target: s.target,
        answer: s.base,
        choices: shuffle([s.base, ...shuffle(topic.sentences.filter((x) => x !== s)).slice(0, 2).map((x) => x.base)]),
      })),
      builds: sentences.slice(pair ? 1 : 0, 3).map((s) => build(s, topic.sentences)),
    };
  });
  // Easy first: match the words, then choose and listen, finally build sentences.
  return [
    ...parts.map((p) => p.match),
    ...shuffle(parts.flatMap((p) => [...p.choices, ...p.listens])),
    ...shuffle(parts.flatMap((p) => p.builds)),
  ];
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
    return [{ kind: "words" }, { kind: "match", pairs: unit.words.slice(0, 4) }, { kind: "match", pairs: unit.words.slice(4) }];
  }
  if (node.kind === "talk") return unit.talks.map((_, index) => ({ kind: "talk", index }));
  if (node.kind === "read") return unit.readings.map((_, index) => ({ kind: "read", index }));
  return checkpointExercises(node.unit);
}

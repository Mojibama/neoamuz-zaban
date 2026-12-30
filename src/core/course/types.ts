/** A unit-and-section course, as written by scripts/build-a1.mjs. Text is the authored original. */
export type Phrase = { id: string; target: string; source?: string };
export type Line = { id: string; speaker: string; text: string };
export type Exercise = { id: string; prompt: string; answer: string } & (
  | { type: "choice"; choices: string[]; correct: number }
  | { type: "typed" }
  | { type: "open" }
);
export type Section = {
  id: string;
  /** Authored lesson ids. One today; a section may hold more. */
  lessons: string[];
  number: number;
  title: string;
  goals: string[];
  phrases: Phrase[];
  note: string;
  dialogue: Line[];
  exercises: Exercise[];
  task: string;
  criteria: string[];
};
export type Unit = { id: string; number: number; title: string; outcome: string; review: string; sections: Section[] };
export type Course = {
  id: string;
  pathId: string;
  level: string;
  source: string;
  target: string;
  version: string;
  clusters: { id: string; title: string; units: string[] }[];
  units: Unit[];
};

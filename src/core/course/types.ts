/** A unit-and-section course, as written by scripts/build-a1.mjs. Text is the authored original. */
export type Phrase = { id: string; target: string; source?: string };
export type Line = { id: string; speaker: string; text: string };
export type Exercise = { id: string; prompt: string; answer: string } & (
  | { type: "choice"; choices: string[]; correct: number }
  | { type: "typed" }
  | { type: "open" }
);
export type SupplementalBlock = { title: string; body: string };
export type SupplementalLesson = {
  id: string; sectionId: string; title: string; sourceFile: string; provenance: string;
  objectives: SupplementalBlock[]; slides: SupplementalBlock[]; grammar: SupplementalBlock[];
  vocabulary: SupplementalBlock[]; expressions: SupplementalBlock[]; dialogues: SupplementalBlock[];
  writing: SupplementalBlock[]; speaking: SupplementalBlock[]; assessment: SupplementalBlock[]; aiContext: SupplementalBlock[];
};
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
  supplemental?: SupplementalLesson[];
};
export type VerbLearningItem = { verb: string; meaning: string; forms: string };
export type UnitLearningDesign = {
  coreVerbs: VerbLearningItem[]; supportingVerbs: VerbLearningItem[];
  grammar: { basic: string; advanced: string };
  words: { basic: string[]; advanced: string[] };
  practiceOrder: string[];
};
export type Unit = { id: string; number: number; title: string; outcome: string; review: string; sections: Section[]; learningDesign?: UnitLearningDesign };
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

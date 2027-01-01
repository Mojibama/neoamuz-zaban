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
export type ReadingQuestion = { question: string; answer: string };
export type Reading = { title: string; text: string; questions: ReadingQuestion[]; form?: { label: string; value: string }[] };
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
  /** Lesson-scoped Basic and Advanced vocabulary, aggregated at unit level in UnitCurriculum. */
  newWords?: { basic: { fr: string; en: string }[]; advanced: { fr: string; en: string }[] };
  /** Independent A1 reading passage and comprehension questions. */
  reading?: Reading;
  /** Lesson-scoped grammar topics, split into progressive Basic and Advanced tiers. */
  grammar?: { basic: string[]; advanced: string[] };
  supplemental?: SupplementalLesson[];
};
export type UnitCurriculum = {
  coreVerbs: { verb: string; focus: string }[];
  supportingLinks: { core: string; verb: string; focus: string }[];
  mainLearningSequence: string[];
  grammar: { basic: string[]; advanced: string[] };
  newWords: {
    basic: { fr: string; en: string }[];
    advanced: { fr: string; en: string }[];
  };
  aiPracticeScope: string;
};
export type Unit = { id: string; number: number; title: string; outcome: string; review: string; curriculum?: UnitCurriculum; sections: Section[] };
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

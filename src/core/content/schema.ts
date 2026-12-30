/**
 * The authoring format. Every content file is JSON with a "kind" field:
 * concept, language, path or lesson. See docs/CONTENT-AUTHORING.md.
 */
import { z } from "zod/v4";
import { isLanguage } from "../languages/registry.ts";
import { CEFR } from "../levels.ts";

const id = z.string().regex(/^[a-z0-9][a-z0-9_-]*$/, "use lower-case letters, digits, - and _");
const text = z.string().trim().min(1);
/** Checked against the registry when a file is read, not when this module loads. */
const unknown = (value: unknown) => `unknown language code "${String(value)}" (see core/languages/definitions.ts)`;
const code = z.string().refine(isLanguage, { error: (issue) => unknown(issue.input) });
const level = z.enum(CEFR);
const proficiency = z.enum([...CEFR, "native"]);
/** The same text in one or more source languages: { "en": "…", "fa": "…" }. */
const localized = z.record(z.string(), text).superRefine((value, ctx) => {
  for (const key of Object.keys(value)) if (!isLanguage(key)) ctx.addIssue({ code: "custom", message: unknown(key), path: [key] });
});
/** Path ids may carry tags such as zh-Hans or pt-BR. They are names only and are never taken apart. */
const pathId = z.string().regex(/^[A-Za-z0-9][A-Za-z0-9_-]*$/, "use letters, digits, - and _");
const placeholder = z.boolean().optional();

export const conceptSchema = z.strictObject({
  kind: z.literal("concept"),
  id,
  topic: text,
  /** Suggested level; a path or lesson may place the concept elsewhere. */
  level,
  title: localized,
  objective: localized,
  related: z.array(id).default([]),
  prerequisites: z.array(id).default([]),
  placeholder,
});

const example = z.strictObject({
  id,
  /** In this file's language. */
  text,
  translations: localized.default({}),
  ipa: text.optional(),
  note: localized.optional(),
});

const vocabularyItem = z.strictObject({
  id,
  expression: text,
  meanings: localized,
  level,
  pronunciation: text.optional(),
  ipa: text.optional(),
  partOfSpeech: text.optional(),
  /** Only for languages that have it. */
  gender: text.optional(),
  example: example.omit({ id: true }).optional(),
  concept: id.optional(),
  notes: localized.optional(),
  /** Fields only this language needs, e.g. plural or root. */
  extra: z.record(z.string(), z.string()).optional(),
});

export const languageSchema = z.strictObject({
  kind: z.literal("language"),
  language: code,
  structures: z.array(z.strictObject({ id, name: localized, form: text.optional(), note: localized.optional() })).default([]),
  realizations: z
    .array(
      z.strictObject({
        id,
        concept: id,
        structures: z.array(id).default([]),
        examples: z.array(example).default([]),
        usage: z.array(z.strictObject({ context: localized, explanation: localized.optional() })).default([]),
        exceptions: z.array(localized).default([]),
      }),
    )
    .default([]),
  vocabulary: z.array(vocabularyItem).default([]),
  placeholder,
});

export const STAGE_TYPES = ["context", "concept", "target", "compare", "pitfalls", "guided", "independent", "review"] as const;

const base = {
  id,
  concept: id,
  /** Instruction, in the source language. */
  prompt: text,
  hint: text.optional(),
  feedback: z.strictObject({ correct: text.optional(), incorrect: text.optional() }).optional(),
};
const choices = {
  choices: z.array(text).min(2),
  answer: z.number().int().min(0),
  /** One explanation per choice, in the source language. */
  choiceFeedback: z.array(text).optional(),
};
const answers = z.array(text).min(1);

export const exerciseSchema = z.discriminatedUnion("type", [
  z.strictObject({ ...base, type: z.literal("multiple_choice"), question: text, ...choices }),
  z.strictObject({ ...base, type: z.literal("fill_blank"), sentence: text.includes("___"), answers }),
  z.strictObject({ ...base, type: z.literal("build_sentence"), meaning: text, answer: text, distractors: z.array(text).default([]) }),
  z.strictObject({ ...base, type: z.literal("translate"), meaning: text, answers }),
  z.strictObject({ ...base, type: z.literal("transform"), original: text, answers }),
  z.strictObject({ ...base, type: z.literal("matching"), pairs: z.array(z.tuple([text, text])).min(2) }),
  z.strictObject({ ...base, type: z.literal("error_correction"), incorrect: text, answers }),
  z.strictObject({ ...base, type: z.literal("listening"), audioText: text, question: text.optional(), ...choices }),
  z.strictObject({ ...base, type: z.literal("reading"), passage: text, question: text, ...choices }),
  z.strictObject({ ...base, type: z.literal("speaking"), cue: text, model: text.optional() }),
  z.strictObject({ ...base, type: z.literal("conversation"), scenario: text, opening: text.optional() }),
]);

export const blockSchema = z.discriminatedUnion("type", [
  z.strictObject({ type: z.literal("text"), text }),
  /** Shows how the source or target language expresses a concept, from the language files. */
  z.strictObject({ type: z.literal("realization"), language: z.enum(["source", "target"]), concept: id, realization: id.optional() }),
  z.strictObject({ type: z.literal("comparison"), rows: z.array(z.strictObject({ aspect: text, source: text, target: text })).min(1) }),
  z.strictObject({ type: z.literal("mistake"), wrong: text, right: text, explanation: text }),
  z.strictObject({ type: z.literal("examples"), items: z.array(z.strictObject({ target: text, source: text })).min(1) }),
]);

export const lessonSchema = z.strictObject({
  kind: z.literal("lesson"),
  id,
  path: pathId,
  level,
  /** Drafts are visible only in the content preview. */
  status: z.enum(["draft", "published"]).default("draft"),
  title: text,
  targetTitle: text.optional(),
  objective: text,
  concepts: z.array(id).min(1),
  prerequisites: z.array(id).default([]),
  vocabulary: z.array(id).default([]),
  stages: z
    .array(
      z.strictObject({
        id,
        type: z.enum(STAGE_TYPES),
        title: text.optional(),
        blocks: z.array(blockSchema).default([]),
        exercises: z.array(exerciseSchema).default([]),
      }),
    )
    .min(1),
  completion: z.strictObject({ minScore: z.number().min(0).max(100) }).default({ minScore: 0 }),
  placeholder,
});

export const pathSchema = z.strictObject({
  kind: z.literal("path"),
  id: pathId,
  source: code,
  target: code,
  status: z.enum(["active", "coming-soon", "demo"]),
  /** "legacy" selects the retired compatibility path; "engine" selects authored or bundled course content. */
  contentSource: z.enum(["legacy", "engine"]).default("engine"),
  /** Content is supplied by the typed bundled-course repository rather than lesson JSON files. */
  bundledCourse: z.boolean().default(false),
  sourceProficiency: proficiency,
  targetProficiency: level,
  levels: z.array(z.strictObject({ level, status: z.enum(["active", "planned"]) })).min(1),
  /** Teaching order. */
  units: z.array(z.strictObject({ id, level, title: text, targetTitle: text.optional(), lessons: z.array(id) })).default([]),
  assessments: z
    .array(z.strictObject({ id, level, title: text, after: z.array(id).default([]), passingScore: z.number().min(0).max(100), exercises: z.array(exerciseSchema).min(1) }))
    .default([]),
  /** When true a lesson cannot be opened before its prerequisites are done. */
  enforcePrerequisites: z.boolean().default(false),
  ai: z.strictObject({ instructions: text.optional() }).default({}),
  /** Example input shown in empty text boxes. */
  samples: z.strictObject({ word: text, meaning: text, sentence: text }).optional(),
  placeholder,
});

export type Concept = z.infer<typeof conceptSchema>;
export type LanguageFile = z.infer<typeof languageSchema>;
export type LearningPath = z.infer<typeof pathSchema>;
export type Lesson = z.infer<typeof lessonSchema>;
export type Exercise = z.infer<typeof exerciseSchema>;
export type Block = z.infer<typeof blockSchema>;
export type Stage = Lesson["stages"][number];
export type Realization = LanguageFile["realizations"][number];
export type Structure = LanguageFile["structures"][number];
export type VocabularyItem = LanguageFile["vocabulary"][number];
export type Localized = Partial<Record<string, string>>;

export const schemas = { concept: conceptSchema, language: languageSchema, path: pathSchema, lesson: lessonSchema };

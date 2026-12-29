import type { Exercise } from "../content/schema.ts";
import { language } from "../languages/registry.ts";

export type Answer = number | string | [string, string][];
/** correct is null for open tasks (speaking, conversation): nothing here can judge them. */
export type Result = { correct: boolean | null; expected?: string; feedback?: string };

/**
 * Ignores capitals (by the rules of the language), spacing, apostrophe shape and the sentence mark
 * at the end, in any script. Accents and other marks are kept.
 */
export function normalize(value: string, code = "en") {
  const clean = value
    .normalize("NFC")
    .toLocaleLowerCase(code)
    .replace(/[’‘ʼ]/g, "'")
    .replace(/\s+/g, " ")
    .replace(/\s*[\p{Sentence_Terminal}…]+\s*$/u, "")
    .replace(/\s+([,;:!?])/g, "$1")
    .trim();
  return language(code).spaced ? clean : clean.replace(/ /g, "");
}

export function checkAnswer(exercise: Exercise, answer: Answer, code = "en"): Result {
  const done = (correct: boolean, expected: string, extra?: string): Result => ({
    correct,
    expected,
    feedback: extra ?? (correct ? exercise.feedback?.correct : exercise.feedback?.incorrect),
  });
  switch (exercise.type) {
    case "multiple_choice":
    case "listening":
    case "reading":
      return done(answer === exercise.answer, exercise.choices[exercise.answer]!, exercise.choiceFeedback?.[answer as number]);
    case "fill_blank":
    case "translate":
    case "transform":
    case "error_correction": {
      const given = normalize(String(answer), code);
      return done(exercise.answers.some((a) => normalize(a, code) === given), exercise.answers[0]!);
    }
    case "build_sentence":
      return done(normalize(String(answer), code) === normalize(exercise.answer, code), exercise.answer);
    case "matching": {
      const want = new Map<string, string>(exercise.pairs as [string, string][]);
      const given = answer as [string, string][];
      return done(given.length === want.size && given.every(([a, b]) => want.get(a) === b), exercise.pairs.map((p) => p.join(" = ")).join(", "));
    }
    default:
      return { correct: null };
  }
}

export const isGraded = (exercise: Exercise) => exercise.type !== "speaking" && exercise.type !== "conversation";

/**
 * The pieces of a sentence to be rebuilt. Spaces separate them; a language written without spaces
 * is cut into words by the device, unless the author put spaces where the cuts should be.
 */
export function tiles(sentence: string, code = "en"): string[] {
  const bare = sentence.replace(/\s*[\p{Sentence_Terminal}…]+\s*$/u, "").trim();
  if (language(code).spaced || /\s/u.test(bare)) return bare.split(/\s+/u).filter(Boolean);
  return [...new Intl.Segmenter(code, { granularity: "word" }).segment(bare)].map((part) => part.segment);
}

export const joinTiles = (parts: string[], code: string) => parts.join(language(code).spaced ? " " : "");

/** Looks languages up and checks their definitions. The list itself is in definitions.ts. */
import { z } from "zod/v4";
import { LANGUAGE_DEFINITIONS } from "./definitions.ts";
import { SCRIPTS, type Script } from "./scripts.ts";

/** A BCP 47 tag such as "fr", "zh-Hans" or "pt-BR". Which tags exist is decided at run time. */
export type LanguageCode = string;

export type LanguageDefinition = {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  script: Script;
  /** BCP 47 tag for speech synthesis. */
  ttsLang: string;
  /** BCP 47 tag for speech recognition; not used yet. */
  sttLang?: string;
  /** Optional hints for showing pronunciation. */
  pronunciation?: { notation: "respelling" | "ipa" | "romanization"; diacritics?: boolean };
};

/** A definition plus what follows from its script. */
export type Language = LanguageDefinition & { dir: "ltr" | "rtl"; spaced: boolean };

/** language[-Script][-REGION][-variant], in the usual capitals. */
export const CODE_PATTERN = /^[a-z]{2,3}(-[A-Z][a-z]{3})?(-([A-Z]{2}|[0-9]{3}))?(-([a-z0-9]{5,8}|[0-9][a-z0-9]{3}))*$/;

const text = z.string().trim().min(1);
const definitionSchema = z.strictObject({
  code: z.string().regex(CODE_PATTERN, "not a language tag like fr, zh-Hans or pt-BR"),
  nativeName: text,
  englishName: text,
  script: z.enum(Object.keys(SCRIPTS) as [Script, ...Script[]]),
  ttsLang: z.string().regex(CODE_PATTERN, "not a language tag"),
  sttLang: z.string().regex(CODE_PATTERN, "not a language tag").optional(),
  pronunciation: z.strictObject({ notation: z.enum(["respelling", "ipa", "romanization"]), diacritics: z.boolean().optional() }).optional(),
});

const resolve = (d: LanguageDefinition): Language => ({ ...d, dir: SCRIPTS[d.script].dir, spaced: SCRIPTS[d.script].spaced });

export function createRegistry(definitions: readonly LanguageDefinition[]) {
  const map = new Map<string, Language>();
  const register = (definition: LanguageDefinition) => {
    const parsed = definitionSchema.safeParse(definition);
    if (!parsed.success) throw new Error(`language "${definition?.code}": ${parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ")}`);
    if (map.has(definition.code)) throw new Error(`language "${definition.code}" is registered twice`);
    map.set(definition.code, resolve(definition));
  };
  definitions.forEach(register);
  return {
    register,
    has: (code: string) => map.has(code),
    codes: () => [...map.keys()],
    all: () => [...map.values()],
    /** An unknown code (say, from old saved data) is shown as itself, never as another language. */
    get: (code: string): Language => map.get(code) ?? resolve({ code, nativeName: code, englishName: code, script: "Latn", ttsLang: code }),
  };
}

export const languages = createRegistry(LANGUAGE_DEFINITIONS);
export const language = (code: string): Language => languages.get(code);
export const isLanguage = (code: string) => languages.has(code);

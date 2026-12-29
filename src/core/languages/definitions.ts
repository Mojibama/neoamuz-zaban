/**
 * THE list of languages. To add one, add an entry here; nothing else in the engine changes.
 * Whether it can be learned depends only on the content that exists for it.
 */
import type { LanguageDefinition } from "./registry.ts";

export const LANGUAGE_DEFINITIONS = [
  { code: "en", nativeName: "English", englishName: "English", script: "Latn", ttsLang: "en-GB", sttLang: "en-GB" },
  { code: "fr", nativeName: "Français", englishName: "French", script: "Latn", ttsLang: "fr-FR", sttLang: "fr-FR", pronunciation: { notation: "respelling" } },
  { code: "de", nativeName: "Deutsch", englishName: "German", script: "Latn", ttsLang: "de-DE", sttLang: "de-DE" },
  { code: "fa", nativeName: "فارسی", englishName: "Persian", script: "Arab", ttsLang: "fa-IR", sttLang: "fa-IR" },
  { code: "ar", nativeName: "العربية", englishName: "Arabic", script: "Arab", ttsLang: "ar-SA", sttLang: "ar-SA", pronunciation: { notation: "ipa", diacritics: true } },
] as const satisfies readonly LanguageDefinition[];

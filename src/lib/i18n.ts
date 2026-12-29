import { en } from "../i18n/en";

/**
 * Interface text. The interface language is separate from the source language that lessons
 * teach in: add a dictionary here to translate the buttons and labels.
 */
const dictionaries: Record<string, Record<string, string>> = { en };
let current = "en";

export function setUiLanguage(code: string) {
  if (dictionaries[code]) current = code;
}

export const uiLanguages = () => Object.keys(dictionaries);

/** Keys are the English wording. */
export function t(key: string, values: Record<string, string | number> = {}) {
  return (dictionaries[current]?.[key] ?? key).replace(/\{(\w+)\}/g, (_, name) => String(values[name] ?? ""));
}

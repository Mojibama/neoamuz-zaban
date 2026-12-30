/** Searchable vocabulary generated only from NeoAmuz's original A1 course. */
import course from "@/courses/en-fr-a1.json";
export type Word = { id: number; target: string; base: string; level: string; pron: string; example: string; exampleBase: string; info: string; category: string };
const entries = course.units.flatMap((unit) => unit.sections.flatMap((section) => section.phrases
  .filter((phrase) => phrase.source && !phrase.target.includes("…"))
  .map((phrase) => ({ target: phrase.target, base: phrase.source!, category: unit.title }))));
export const words: Word[] = entries
  .filter((word, i, all) => all.findIndex((other) => other.target === word.target && other.base === word.base) === i)
  .map((word, i) => ({ id: 100001 + i, ...word, level: "A1", pron: "", example: "", exampleBase: "", info: "" }));
const plain = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
export function searchWords(query: string, limit = 20) {
  const needle = plain(query.trim());
  if (!needle) return [];
  const rank = (word: Word) => plain(word.target) === needle || plain(word.base) === needle ? 0 : plain(word.target).startsWith(needle) || plain(word.base).startsWith(needle) ? 1 : 2;
  return words.filter((word) => plain(`${word.target} ${word.base}`).includes(needle)).sort((a, b) => rank(a) - rank(b)).slice(0, limit);
}

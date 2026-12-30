/**
 * The searchable word list, built from the app's own lessons: the new A1 course and the word
 * lists of the original A2 lessons. It replaces a list whose licence forbids commercial use.
 */
import course from "@/courses/en-fr-a1.json";
import { courseData } from "@/legacy";

export type Word = { id: number; target: string; base: string; level: string; pron: string; example: string; exampleBase: string; info: string; category: string };

const word = (id: number, target: string, base: string, level: string, category: string): Word => ({ id, target, base, level, pron: "", example: "", exampleBase: "", info: "", category });

const a1 = course.units.flatMap((u) =>
  u.sections.flatMap((s) =>
    (s.phrases as { target: string; source?: string }[]).filter((p) => p.source && !p.target.includes("…")).map((p) => ({ target: p.target, base: p.source!, category: u.title })),
  ),
);
const a2 = (courseData.lessons as { level: string; title: string; words?: { target: string; base: string }[] }[])
  .filter((l) => l.level === "A2")
  .flatMap((l) => (l.words ?? []).map((w) => ({ ...w, category: l.title })));

export const words: Word[] = [...a1.map((w) => ({ ...w, level: "A1" })), ...a2.map((w) => ({ ...w, level: "A2" }))]
  .filter((w, i, all) => all.findIndex((x) => x.target === w.target && x.base === w.base) === i)
  // Ids start well above the old list's, so an old saved link can never open a different word.
  .map((w, i) => word(100001 + i, w.target, w.base, w.level, w.category));

const plain = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function searchWords(query: string, limit = 20) {
  const needle = plain(query.trim());
  if (!needle) return [];
  // Exact and leading matches come first.
  const rank = (w: Word) =>
    plain(w.target) === needle || plain(w.base) === needle ? 0 : plain(w.target).startsWith(needle) || plain(w.base).startsWith(needle) ? 1 : 2;
  return words
    .filter((w) => plain(`${w.target} ${w.base}`).includes(needle))
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, limit);
}

import { vocabData as vocab } from "@/legacy";

export const words = (vocab as [number, string, string, string, string, string, string, string, string][]).map(
  ([id, target, base, level, pron, example, exampleBase, info, category]) => ({ id, target, base, level, pron, example, exampleBase, info, category }),
);

const plain = (text: string) => text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

export function searchWords(query: string, limit = 20) {
  const needle = plain(query.trim());
  if (!needle) return [];
  // Exact and leading matches come first.
  const rank = (w: (typeof words)[number]) =>
    plain(w.target) === needle || plain(w.base) === needle ? 0 : plain(w.target).startsWith(needle) || plain(w.base).startsWith(needle) ? 1 : 2;
  return words
    .filter((w) => (w.level === "A1" || w.level === "A2") && plain(`${w.target} ${w.base}`).includes(needle))
    .sort((a, b) => rank(a) - rank(b))
    .slice(0, limit);
}

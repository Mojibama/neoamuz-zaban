import { Link } from "@tanstack/react-router";
import { BookOpen, Plus, Check } from "lucide-react";
import { ListenButton } from "@/components/listen";
import { Button } from "@/components/ui/button";
import type { SupplementalBlock } from "@/core/course/types";
import { config } from "@/config/language-pair";
import { useHydrated, useLearner, useProgress } from "@/lib/progress";

type VocabularyItem = {
  fr: string;
  en: string;
  partOfSpeech?: string;
  ipa?: string;
  example?: string;
  exampleEn?: string;
};

const clean = (value: string) => value.replace(/^\*+|\*+$/g, "").replace(/<[^>]*>/g, "").trim();
const cellsOf = (line: string) => line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(clean);

function parseVocabulary(blocks: SupplementalBlock[]): VocabularyItem[] {
  const found: VocabularyItem[] = [];
  for (const block of blocks) {
    const lines = block.body.split(/\r?\n/);
    const headerIndex = lines.findIndex((line) => /\|\s*french\s*\|/i.test(line));
    if (headerIndex >= 0) {
      const headers = cellsOf(lines[headerIndex]!).map((cell) => cell.toLowerCase());
      for (const line of lines.slice(headerIndex + 2)) {
        if (!line.includes("|")) break;
        const cells = cellsOf(line);
        const get = (...names: string[]) => {
          const index = headers.findIndex((header) => names.some((name) => header.includes(name)));
          return index >= 0 ? cells[index] ?? "" : "";
        };
        const fr = get("french");
        const en = get("english");
        if (!fr || !en || /^[-: ]+$/.test(fr)) continue;
        found.push({
          fr, en,
          partOfSpeech: get("part of speech", "word class") || undefined,
          ipa: get("ipa", "pronunciation") || undefined,
          example: get("example") || undefined,
        });
      }
      continue;
    }
    const pattern = /\*([^*]+)\*(?:\s*\([^)]*\))?\s*[—–-]\s*([^;\n]+)/g;
    for (const match of block.body.matchAll(pattern)) {
      const fr = clean(match[1]!);
      const en = clean(match[2]!);
      if (fr && en) found.push({ fr, en });
    }
  }
  return found.filter((item, index, all) => all.findIndex((other) => other.fr.toLowerCase() === item.fr.toLowerCase()) === index);
}

export function VocabularyCards({
  blocks, basic, advanced, phrases, tier,
}: {
  blocks: SupplementalBlock[];
  basic: { fr: string; en: string }[];
  advanced: { fr: string; en: string }[];
  phrases: { target: string; source?: string }[];
  tier?: "basic" | "advanced";
}) {
  const hydrated = useHydrated();
  const savedCards = useLearner((state) => state.leitnerCards);
  const addLeitnerCard = useProgress((state) => state.addLeitnerCard);
  const parsed = parseVocabulary(blocks);
  const normalizeTerm = (value: string) => value.toLocaleLowerCase().replace(/^(un|une|le|la|les|l['’])\\s*/i, "").trim();
  const advancedTerms = new Set(advanced.map((word) => normalizeTerm(word.fr)));
  const tierParsed = tier
    ? parsed.filter((item) => tier === "advanced"
      ? advancedTerms.has(normalizeTerm(item.fr))
      : !advancedTerms.has(normalizeTerm(item.fr)))
    : parsed;
  const selectedWords = tier === "basic" ? basic : tier === "advanced" ? advanced : [...basic, ...advanced];
  const knownTerms = new Set(tierParsed.map((item) => normalizeTerm(item.fr)));
  const rawItems: VocabularyItem[] = [
    ...tierParsed,
    ...selectedWords.filter((word) => !knownTerms.has(normalizeTerm(word.fr))).map((word) => ({ ...word })),
  ];
  const items = rawItems.map((item) => {
    if (item.example) return item;
    const term = item.fr.toLocaleLowerCase();
    const withoutArticle = term.replace(/^(un|une|le|la|les|l['’])\\s*/i, "");
    const phrase = phrases
      .filter((candidate) => candidate.target.toLocaleLowerCase().includes(term) || candidate.target.toLocaleLowerCase().includes(withoutArticle))
      .sort((left, right) => left.target.length - right.target.length)[0];
    return phrase ? { ...item, example: phrase.target, exampleEn: phrase.source } : item;
  });
  if (!items.length) return <p className="text-sm text-muted">There is no vocabulary content for this lesson yet.</p>;

  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {items.map((item, index) => {
        const saved = savedCards.some((card) => card.target.toLocaleLowerCase() === item.fr.toLocaleLowerCase());
        return (
          <article key={`${item.fr}-${index}`} className="rounded-2xl border border-line bg-card p-4 shadow-card">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <Link
                  to="/dictionary/$word"
                  params={{ word: item.fr }}
                  className="text-lg font-bold text-accent underline-offset-4 hover:underline"
                >
                  <span lang="fr">{item.fr}</span>
                </Link>
                <p className="mt-1 text-sm font-medium text-ink">{item.en}</p>
              </div>
              {item.partOfSpeech ? <span className="shrink-0 rounded-full bg-paper px-2 py-1 text-xs text-muted">{item.partOfSpeech}</span> : null}
            </div>
            {item.ipa ? <p className="mt-2 text-xs text-muted">{item.ipa}</p> : null}
            {item.example ? <div className="mt-3 rounded-xl bg-paper p-3"><p lang="fr" className="text-sm font-medium">{item.example}</p>{item.exampleEn ? <p className="mt-1 text-xs text-muted">{item.exampleEn}</p> : null}</div> : <p className="mt-3 text-xs text-muted">Example sentences are available in the word details when provided by the dictionary.</p>}
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <ListenButton text={item.fr} code={config.target.code} label="Listen" className="h-9 px-3" />
              <Button
                size="sm"
                variant={saved ? "success" : "secondary"}
                disabled={!hydrated || saved}
                onClick={() => addLeitnerCard({ target: item.fr, base: item.en, example: item.example })}
              >
                {saved ? <Check className="size-4" /> : <Plus className="size-4" />}
                {saved ? "In Leitner" : "Add to Leitner"}
              </Button>
            </div>
            <Link to="/dictionary/$word" params={{ word: item.fr }} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-muted hover:text-accent">
              <BookOpen className="size-3.5" /> More word information
            </Link>
          </article>
        );
      })}
    </div>
  );
}

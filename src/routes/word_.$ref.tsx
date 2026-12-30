import { config } from "@/config/language-pair";
import { t } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";
import { ListenButton } from "@/components/listen";
import { Button } from "@/components/ui/button";
import { course } from "@/data/course";
import { verbs } from "@/data/verbs";
import { words } from "@/data/words";
import { useHydrated, useProgress, useLearner } from "@/lib/progress";

export const Route = createFileRoute("/word_/$ref")({ component: WordPage });

const headword = (target: string) =>
  (target.split(" / ")[0] ?? target).replace(/^(le |la |les |un |une |des |l'|l’)/i, "").replace(/[?!.…]/g, "").trim();

type Section = { title: string; lines: string[] };
const SKIP = /further reading|references|anagrams|conjugation|declension/i;

/** The whole French entry from Wiktionary (meanings, examples, pronunciation, etymology, synonyms...). */
function parseEntry(html: string): Section[] {
  const doc = new DOMParser().parseFromString(html, "text/html");
  doc.querySelectorAll("style, script, sup, .mw-editsection, table, audio, figure").forEach((el) => el.remove());
  const sections: Section[] = [];
  let inFrench = false;
  let current: Section | null = null;
  for (const el of Array.from(doc.querySelector(".mw-parser-output")?.children ?? [])) {
    const heading = el.matches("h2,h3,h4,h5,h6") ? el : el.querySelector(":scope > h2, :scope > h3, :scope > h4, :scope > h5, :scope > h6");
    if (heading) {
      const title = heading.textContent?.trim() ?? "";
      if (heading.tagName === "H2") inFrench = title === "French";
      current = inFrench && heading.tagName !== "H2" && !SKIP.test(title) ? { title, lines: [] } : null;
      if (current) sections.push(current);
      continue;
    }
    if (!current) continue;
    const items = el.matches("ul, ol") ? Array.from(el.children) : el.querySelectorAll("li").length ? Array.from(el.querySelectorAll("li")) : [el];
    for (const item of items) {
      const line = item.textContent?.replace(/\s+/g, " ").trim();
      if (line && current.lines.length < 15) current.lines.push(line);
    }
  }
  return sections.filter((section) => section.lines.length);
}

/** Needs an internet connection. */
function useWiktionary(term: string) {
  const [sections, setSections] = useState<Section[] | null>(null);
  useEffect(() => {
    let live = true;
    setSections(null);
    if (!term) return;
    fetch(`https://${config.base.code}.wiktionary.org/w/api.php?action=parse&format=json&formatversion=2&prop=text&redirects=1&origin=*&page=${encodeURIComponent(term)}`)
      .then((res) => res.json())
      .then((data: { parse?: { text: string } }) => live && setSections(parseEntry(data.parse?.text ?? "")))
      .catch(() => live && setSections([]));
    return () => {
      live = false;
    };
  }, [term]);
  return sections;
}

function WordPage() {
  const { ref } = Route.useParams();
  const hydrated = useHydrated();
  const cards = useLearner((s) => s.leitnerCards);
  const addCard = useProgress((s) => s.addLeitnerCard);
  const id = ref.slice(2);
  const card = ref.startsWith("c-") ? cards.find((c) => c.id === id) : undefined;
  // "l-<lessonId>~<index>" is a new word from a lesson.
  const [lessonId, wordIndex] = ref.startsWith("l-") ? id.split("~") : [];
  const lessonWord = course.find((l) => l.id === lessonId)?.words?.[Number(wordIndex)];
  const own = card ?? lessonWord;
  const entry = ref.startsWith("v-")
    ? words.find((w) => String(w.id) === id)
    : own && (words.find((w) => w.target === own.target) ?? words.find((w) => headword(w.target) === headword(own.target)));
  const term = own?.target ?? entry?.target ?? "";
  const sections = useWiktionary(headword(term));
  const otherSenses = words.filter((w) => w.id !== entry?.id && headword(w.target) === headword(term));
  const verb = verbs.find((v) => v.infinitive === headword(term));

  if (!term) return <p className="text-muted">{hydrated ? t("This word was not found.") : t("Loading…")}</p>;
  const saved = cards.some((c) => c.target === term);
  const example = entry?.example || card?.example;

  return (
    <div>
      <button type="button" onClick={() => window.history.back()} className="inline-flex items-center gap-2 text-sm font-medium text-muted">
        <ArrowLeft className="size-4" /> {t("Back")}
      </button>
      <h1 className="mt-4 text-4xl text-ink">{term}</h1>
      {entry?.pron ? <p className="mt-2 text-lg text-muted">{entry.pron}</p> : null}
      <p className="mt-2 text-xl">{own?.base ?? entry?.base}</p>
      {entry ? (
        <p className="mt-2 text-sm font-semibold text-accent">
          {[entry.level, entry.category].filter(Boolean).join(" · ")}
        </p>
      ) : null}
      {entry?.info ? <p className="mt-3 rounded-lg bg-accent-soft px-4 py-3 text-sm">{entry.info}</p> : null}
      <div className="mt-4 flex flex-wrap gap-2">
        <ListenButton text={term.split(" / ").join(", ")} />
        {saved ? (
          <Button variant="success" disabled>{t("In Leitner")} ✓</Button>
        ) : (
          <Button disabled={!hydrated} onClick={() => addCard({ target: term, base: own?.base ?? entry?.base ?? "", example: example || undefined })}>
            + {t("Leitner")}
          </Button>
        )}
      </div>
      {example ? (
        <section className="mt-6 rounded-xl border border-line bg-card p-5">
          <h2 className="text-xl">{t("Example")}</h2>
          <p className="mt-2 font-medium">{example}</p>
          {entry?.example === example ? <p className="text-sm text-muted">{entry.exampleBase}</p> : null}
          <ListenButton className="mt-3" text={example} />
        </section>
      ) : null}
      <div className="mt-4 grid grid-cols-2 gap-3">
        {config.dictionaries(headword(term)).map(([name, url]) => (
          <Button key={name} asChild variant="secondary">
            <a href={url} target="_blank" rel="noreferrer">{name} ↗</a>
          </Button>
        ))}
      </div>
      {otherSenses.length ? (
        <section className="mt-4 rounded-xl bg-card p-5 shadow-card">
          <h2 className="text-xl">{t("Other meanings")}</h2>
          {otherSenses.map((w) => (
            <div key={w.id} className="mt-3">
              <p className="font-medium">{w.target} — {w.base}</p>
              <p className="text-sm text-muted">{w.info}</p>
              {w.example ? <p className="mt-1 text-sm italic">{w.example} — {w.exampleBase}</p> : null}
            </div>
          ))}
        </section>
      ) : null}
      {verb ? (
        <Button asChild variant="secondary" className="mt-4 w-full">
          <Link to="/verbs/$verbId" params={{ verbId: verb.id }}>{t("Conjugation of {verb}", { verb: verb.infinitive })}</Link>
        </Button>
      ) : null}
      <section className="mt-4 rounded-xl bg-card p-5 shadow-card">
        <h2 className="text-xl">{t("Full dictionary entry")}</h2>
        {sections === null ? <p className="mt-2 text-sm text-muted">{t("Loading (needs internet)…")}</p> : null}
        {sections?.length === 0 ? <p className="mt-2 text-sm text-muted">{t("No extra entry available.")}</p> : null}
        {sections?.map((section, i) => (
          <div key={i} className="mt-4">
            <p className="text-sm font-semibold text-accent">{section.title}</p>
            <ul className="mt-1 list-disc pl-5 text-sm leading-6">
              {section.lines.map((line, k) => (
                <li key={k}>{line}</li>
              ))}
            </ul>
          </div>
        ))}
        <p className="mt-4 text-xs text-muted">Source: Wiktionary, CC BY-SA 4.0</p>
      </section>
    </div>
  );
}

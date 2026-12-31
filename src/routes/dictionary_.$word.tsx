import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, ExternalLink, Volume2 } from "lucide-react";
import { ListenButton } from "@/components/listen";
import { Button } from "@/components/ui/button";
import { config } from "@/config/language-pair";
import { t } from "@/lib/i18n";

export const Route = createFileRoute("/dictionary/$word")({ component: DictionaryPage });

type Sense = {
  definition?: string;
  tags?: string[];
  examples?: string[];
  translations?: { word?: string; language?: { code?: string; name?: string } }[];
  synonyms?: string[];
  antonyms?: string[];
  subsenses?: Sense[];
};
type Entry = {
  language?: { code?: string; name?: string };
  partOfSpeech?: string;
  pronunciations?: { type?: string; text?: string; tags?: string[] }[];
  forms?: { word?: string; tags?: string[] }[];
  senses?: Sense[];
  synonyms?: string[];
  antonyms?: string[];
};
type ApiResponse = { word?: string; entries?: Entry[]; source?: { url?: string } };

function DictionaryPage() {
  const { word } = Route.useParams();
  const [entries, setEntries] = useState<Entry[] | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "missing" | "offline" | "error" | "limited">("loading");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    setStatus("loading");
    setEntries(null);
    fetch(`https://freedictionaryapi.com/api/v1/entries/fr/${encodeURIComponent(word)}?translations=true`, { signal: controller.signal })
      .then(async (response) => {
        if (response.status === 404) { setStatus("missing"); return null; }
        if (response.status === 429) { setStatus("limited"); return null; }
        if (!response.ok) throw new Error("Dictionary request failed");
        return await response.json() as ApiResponse;
      })
      .then((data) => {
        if (!data || controller.signal.aborted) return;
        const frenchEntries = (data.entries ?? []).filter((entry) => entry.language?.code === "fr");
        setSourceUrl(data.source?.url ?? `https://en.wiktionary.org/wiki/${encodeURIComponent(word)}`);
        setEntries(frenchEntries);
        setStatus(frenchEntries.length ? "ready" : "missing");
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus(typeof navigator !== "undefined" && !navigator.onLine ? "offline" : "error");
      });
    return () => controller.abort();
  }, [word, retry]);

  const audioWord = word.trim();
  const [sourceUrl, setSourceUrl] = useState("");

  return (
    <main className="mx-auto grid max-w-3xl gap-5">
      <Link to="/practice" className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
        <ArrowLeft className="size-4" /> Back to Practice
      </Link>
      <header className="rounded-3xl bg-card p-5 shadow-card sm:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">French–English Dictionary</p>
        <h1 className="mt-2 text-3xl font-bold" lang="fr">{word}</h1>
        <div className="mt-4"><ListenButton text={audioWord} code={config.target.code} /></div>
      </header>

      {status === "loading" ? <section role="status" className="rounded-2xl border border-line bg-card p-5 text-sm text-muted">Searching the online dictionary…</section> : null}
      {status === "missing" ? <section role="status" className="rounded-2xl border border-line bg-card p-5"><h2 className="font-bold">No entry found</h2><p className="mt-1 text-sm text-muted">Try another spelling or check the accents.</p></section> : null}
      {status === "offline" ? <section role="alert" className="rounded-2xl border border-line bg-card p-5"><h2 className="font-bold">You are offline</h2><p className="mt-1 text-sm text-muted">Connect to the internet and try again.</p><Button className="mt-3" variant="secondary" onClick={() => setRetry((value) => value + 1)}>Try again</Button></section> : null}
      {status === "limited" ? <section role="alert" className="rounded-2xl border border-line bg-card p-5"><h2 className="font-bold">Search limit reached</h2><p className="mt-1 text-sm text-muted">The dictionary service is temporarily limiting requests. Please try again later.</p></section> : null}
      {status === "error" ? <section role="alert" className="rounded-2xl border border-line bg-card p-5"><h2 className="font-bold">Dictionary unavailable</h2><p className="mt-1 text-sm text-muted">We could not load this entry right now.</p><Button className="mt-3" variant="secondary" onClick={() => setRetry((value) => value + 1)}>Try again</Button></section> : null}

      {entries?.map((entry, index) => (
        <section key={`${entry.partOfSpeech ?? "entry"}-${index}`} className="rounded-2xl border border-line bg-card p-5 shadow-card">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-bold capitalize">{entry.partOfSpeech ?? "Word"}</h2>
            <span className="rounded-full bg-paper px-2.5 py-1 text-xs text-muted">French</span>
          </div>
          {entry.pronunciations?.length ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {entry.pronunciations.filter((p) => p.type === "ipa" && p.text).map((p, i) => <span key={i} className="rounded-lg bg-paper px-3 py-1.5 text-sm text-muted">{p.text}</span>)}
            </div>
          ) : null}
          {entry.forms?.length ? <div className="mt-3 flex flex-wrap gap-2">{entry.forms.map((form, i) => <span key={i} className="rounded-lg bg-paper px-2.5 py-1 text-xs">{form.word}{form.tags?.length ? ` · ${form.tags.join(", ")}` : ""}</span>)}</div> : null}
          <ol className="mt-4 list-decimal space-y-4 ps-5">
            {entry.senses?.map((sense, i) => (
              <li key={i} className="ps-1">
                <p className="text-sm leading-6">{sense.definition}</p>
                {sense.tags?.length ? <p className="mt-1 text-xs text-muted">{sense.tags.join(" · ")}</p> : null}
                {sense.examples?.length ? <div className="mt-2 space-y-2">{sense.examples.map((example, j) => <p key={j} className="rounded-lg bg-paper p-3 text-sm italic">{example}</p>)}</div> : null}
                      {sense.translations?.filter((item) => item.language?.code === "en" && item.word).length ? <p className="mt-2 text-sm"><span className="font-semibold">English equivalents: </span>{sense.translations.filter((item) => item.language?.code === "en" && item.word).map((item) => item.word).join(", ")}</p> : null}
                {sense.synonyms?.length ? <p className="mt-2 text-sm"><span className="font-semibold">Synonyms: </span>{sense.synonyms.join(", ")}</p> : null}
                {sense.antonyms?.length ? <p className="mt-1 text-sm"><span className="font-semibold">Antonyms: </span>{sense.antonyms.join(", ")}</p> : null}
                  {sense.subsenses?.length ? <ul className="mt-2 list-disc space-y-2 ps-5">{sense.subsenses.map((sub, j) => <li key={j} className="text-sm">{sub.definition}{sub.examples?.map((example, k) => <p key={k} className="mt-1 rounded-lg bg-paper p-2 italic">{example}</p>)}</li>)}</ul> : null}
              </li>
            ))}
          </ol>
          {entry.synonyms?.length ? <div className="mt-4 border-t border-line pt-3"><h3 className="text-sm font-semibold">Synonyms</h3><p className="mt-1 text-sm text-muted">{entry.synonyms.join(", ")}</p></div> : null}
          {entry.antonyms?.length ? <div className="mt-2"><h3 className="text-sm font-semibold">Antonyms</h3><p className="mt-1 text-sm text-muted">{entry.antonyms.join(", ")}</p></div> : null}
        </section>
      ))}

      {entries?.length ? (
        <footer className="rounded-xl bg-paper p-4 text-xs leading-5 text-muted">
          Dictionary data from <a href="https://freedictionaryapi.com/" target="_blank" rel="noreferrer" className="font-semibold underline">FreeDictionaryAPI.com</a>, sourced from Wiktionary under CC BY-SA 4.0. <a href={sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-semibold underline">View source <ExternalLink className="size-3" /></a>
        </footer>
      ) : null}
    </main>
  );
}

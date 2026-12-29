import { usePath } from "@/lib/learning";
import { language } from "@/core/languages/registry";
import { catalog } from "@/core/content";
import { t } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { ListenButton } from "@/components/listen";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import { type LeitnerCard, isDue, useHydrated, useProgress, useLearner } from "@/lib/progress";
import { words } from "@/data/words";

export const Route = createFileRoute("/leitner")({
  component: LeitnerPage,
});

function LeitnerPage() {
  const hydrated = useHydrated();
  const { id: pathId, path, source, target, legacy } = usePath();
  const allPaths = useProgress((s) => s.paths);
  const [combined, setCombined] = useState(false);
  const otherCards = Object.values(allPaths).filter((p) => p.pathId !== pathId && p.leitnerCards.length);
  const own = useLearner((s) => s.leitnerCards);
  // Cards of other directions join only when the learner asks for it.
  const cards = useMemo(() => (combined ? Object.values(allPaths).flatMap((p) => p.leitnerCards) : own), [combined, allPaths, own]);
  const addCard = useProgress((s) => s.addLeitnerCard);
  const removeCard = useProgress((s) => s.removeLeitnerCard);
  const reviewCard = useProgress((s) => s.reviewLeitnerCard);

  const [fr, setFr] = useState("");
  const [en, setEn] = useState("");
  const [example, setExample] = useState("");
  const [mode, setMode] = useState<"list" | "review" | "level">("list");
  const [reviewIndex, setReviewIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [level, setLevel] = useState("A1");
  const saved = useMemo(() => new Set(cards.map((c) => c.target)), [cards]);
  const fresh = useMemo(() => {
    // Some spellings have two entries (two meanings); offer each spelling once.
    const seen = new Set(saved);
    return (legacy ? words : []).filter((w) => w.level === level && !seen.has(w.target) && seen.add(w.target));
  }, [level, saved, legacy]);
  const nextFive = fresh.slice(0, 5);

  const due = useMemo(
    () => (hydrated ? cards.filter((c) => isDue(c.nextReview)).sort((a, b) => a.box - b.box) : []),
    [cards, hydrated],
  );
  const byBox = useMemo(() => {
    const map: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const c of cards) map[c.box] = (map[c.box] ?? 0) + 1;
    return map;
  }, [cards]);

  const [queue, setQueue] = useState<string[]>([]);
  const current = cards.find((c) => c.id === queue[reviewIndex]);

  // Review opens by default, so fill the queue once the saved cards have loaded.
  useEffect(() => {
    if (!hydrated || due.length === 0) return;
    setQueue(due.map((c) => c.id));
    setMode("review");
  }, [hydrated]);

  function handleAdd(e: FormEvent) {
    e.preventDefault();
    if (!fr.trim() || !en.trim()) return;
    addCard({ target: fr.trim(), base: en.trim(), example: example.trim() || undefined });
    setFr("");
    setEn("");
    setExample("");
  }

  function startReview() {
    setQueue(due.map((c) => c.id));
    setReviewIndex(0);
    setFlipped(false);
    setMode("review");
  }

  function answer(known: boolean) {
    if (!current) return;
    reviewCard(current.id, known, current.pathId);
    setFlipped(false);
    if (reviewIndex + 1 >= queue.length) {
      setQueue([]);
      setMode("list");
    } else {
      setReviewIndex((i) => i + 1);
    }
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        <Button variant={mode === "list" ? "primary" : "secondary"} onClick={() => setMode("list")}>
          {t("All cards")} ({cards.length})
        </Button>
        <Button variant={mode === "review" ? "primary" : "secondary"} onClick={startReview} disabled={due.length === 0}>
          {t("Review due")} ({due.length})
        </Button>
      </div>
      {otherCards.length ? (
        <label className="mt-3 flex items-center gap-2 text-sm text-muted">
          <input type="checkbox" checked={combined} onChange={(e) => { setCombined(e.target.checked); setMode("list"); }} />
          {t("Include cards from my other paths: {names}", { names: otherCards.map((p) => `${language(p.source).englishName} → ${language(p.target).englishName}`).join(", ") })}
        </label>
      ) : null}
      <div className={cn("mt-3 flex justify-between gap-1", !legacy && "hidden")}>
        {["A1", "A2", "B1", "B2", "C1", "C2"].map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={mode === "level" && level === item}
            disabled={item > "A2"}
            onClick={() => {
              setLevel(item);
              setMode("level");
            }}
            className={cn(
              "size-12 rounded-full border-2 text-sm font-bold",
              mode === "level" && level === item ? "border-accent bg-accent text-white shadow-md" : "border-accent/40 bg-card text-accent",
              item > "A2" && "border-line bg-line text-muted",
            )}
          >
            {item > "A2" ? "🔒" : item}
          </button>
        ))}
      </div>

      {mode === "level" ? (
        <div className="mt-6">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-muted">{t("{n} new {level} words", { n: fresh.length, level })}</p>
            <Button
              disabled={!hydrated || nextFive.length === 0}
              onClick={() => nextFive.forEach((w) => addCard({ target: w.target, base: w.base, example: w.example || undefined }))}
            >
              {t("Add 5")}
            </Button>
          </div>
          <ul className="mt-3 grid gap-2">
            {nextFive.map((w) => (
              <li key={w.id}>
                <Link to="/word/$ref" params={{ ref: `v-${w.id}` }} className="flex items-baseline justify-between gap-3 rounded-xl bg-card px-4 py-3 shadow-card">
                  <span className="font-display text-xl">{w.target}</span>
                  <span className="text-right text-sm text-muted">{w.base}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {mode === "list" ? (
        <>
          <div className="mt-6 grid grid-cols-5 gap-2">
            {[1, 2, 3, 4, 5].map((box) => (
              <div
                key={box}
                className="rounded-lg border border-line bg-card px-2 py-3 text-center shadow-card"
              >
                <p className="text-xs font-medium text-muted">{t("Box {n}", { n: box })}</p>
                <p className="mt-1 font-display text-2xl text-ink">{byBox[box] ?? 0}</p>
              </div>
            ))}
          </div>

          <form onSubmit={handleAdd} className="mt-8 space-y-3 rounded-xl border border-line bg-card p-4 shadow-card">
            <p className="flex items-center gap-2 text-sm font-medium text-ink">
              <Plus className="size-4" /> {t("Add a word or phrase")}
            </p>
            <label className="block">
              <span className="text-xs text-muted">{target.englishName}</span>
              <input
                dir={target.dir}
                value={fr}
                onChange={(e) => setFr(e.target.value)}
                placeholder={path?.samples?.word ?? ""}
                className="mt-1 h-11 w-full rounded-md border border-line bg-paper px-3 text-base text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                required
              />
            </label>
            <label className="block">
              <span className="text-xs text-muted">{t("{base} meaning", { base: source.englishName })}</span>
              <input
                dir={source.dir}
                value={en}
                onChange={(e) => setEn(e.target.value)}
                placeholder={path?.samples?.meaning ?? ""}
                className="mt-1 h-11 w-full rounded-md border border-line bg-paper px-3 text-base text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                required
              />
            </label>
            <label className="block">
              <span className="text-xs text-muted">{t("Example sentence (optional)")}</span>
              <input
                dir={target.dir}
                value={example}
                onChange={(e) => setExample(e.target.value)}
                placeholder={path?.samples?.sentence ?? ""}
                className="mt-1 h-11 w-full rounded-md border border-line bg-paper px-3 text-base text-ink placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              />
            </label>
            <Button type="submit" disabled={!fr.trim() || !en.trim()}>
              {t("Add to box 1")}
            </Button>
          </form>

          <ul className="mt-8 space-y-3">
            {!hydrated ? (
              <li className="text-sm text-muted">{t("Loading…")}</li>
            ) : cards.length === 0 ? (
              <li className="rounded-lg border border-dashed border-line px-4 py-8 text-center text-sm text-muted">
                {t("No cards yet. Add a word above to start your Leitner deck.")}
              </li>
            ) : (
              cards
                .slice()
                .sort((a, b) => a.box - b.box || a.target.localeCompare(b.target))
                .map((card) => <CardRow key={card.id} card={card} onRemove={(id) => removeCard(id, card.pathId)} />)
            )}
          </ul>
        </>
      ) : null}

      {mode === "review" ? (
        <div className="mt-8">
          {!current ? (
            <p className="text-muted">{t("No cards due.")}</p>
          ) : (
            <div className="mx-auto max-w-md">
              <p className="text-sm text-muted">
                {t("Card {i} of {total}", { i: reviewIndex + 1, total: queue.length })} · {t("Box {n}", { n: current.box })}
              </p>
              <button
                type="button"
                onClick={() => setFlipped((f) => !f)}
                className="mt-4 flex min-h-[12rem] w-full flex-col items-center justify-center gap-3 rounded-xl border border-line bg-card p-6 text-center shadow-card transition-colors hover:bg-paper-deep"
              >
                {!flipped ? (
                  <>
                    <p dir="auto" className="font-display text-3xl text-ink">{current.target}</p>
                    <p className="text-sm text-muted">{t("Tap to reveal")}</p>
                  </>
                ) : (
                  <>
                    <p dir="auto" className="text-xl text-ink">{current.base}</p>
                    {current.example ? (
                      <p dir="auto" className="mt-2 text-sm text-muted">{current.example}</p>
                    ) : null}
                  </>
                )}
              </button>
              <Link to="/word/$ref" params={{ ref: `c-${current.id}` }} hidden={catalog.paths.get(current.pathId)?.contentSource !== "legacy"} className="mt-3 block text-center text-sm font-semibold text-accent">
                {t("Dictionary page")} →
              </Link>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                <ListenButton text={current.target} code={current.targetLanguage} />
                {current.example ? (
                  <ListenButton text={current.example} code={current.targetLanguage} label={t("Example")} />
                ) : null}
              </div>
              {flipped ? (
                <div className="mt-6 flex gap-3">
                  <Button variant="danger" size="lg" className="flex-1" onClick={() => answer(false)}>
                    {t("Again")}
                  </Button>
                  <Button variant="success" size="lg" className="flex-1" onClick={() => answer(true)}>
                    {t("Knew it")}
                  </Button>
                </div>
              ) : null}
            </div>
          )}
        </div>
      ) : null}

    </div>
  );
}

function CardRow({
  card,
  onRemove,
}: {
  card: LeitnerCard;
  onRemove: (id: string) => void;
}) {
  const due = isDue(card.nextReview);
  return (
    <li className="flex flex-col gap-2 rounded-xl border border-line bg-card p-4 shadow-card sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-2">
          {catalog.paths.get(card.pathId)?.contentSource !== "legacy" ? <span dir="auto" className="font-display text-xl">{card.target}</span> : null}
          <Link to="/word/$ref" params={{ ref: `c-${card.id}` }} dir="auto" hidden={catalog.paths.get(card.pathId)?.contentSource !== "legacy"} className="font-display text-xl text-accent underline underline-offset-4">
            {card.target}
          </Link>
          <span dir="auto" className="text-sm text-muted">{card.base}</span>
        </div>
        {card.example ? <p dir="auto" className="mt-1 text-sm text-muted">{card.example}</p> : null}
        <p className="mt-1 text-xs text-muted">
          {t("Box {n}", { n: card.box })}
          {due ? ` · ${t("due today")}` : ` · ${t("next {date}", { date: card.nextReview })}`}
        </p>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        <ListenButton text={card.target} code={card.targetLanguage} />
        {card.example ? (
          <ListenButton text={card.example} code={card.targetLanguage} label={t("Ex.")} />
        ) : null}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-line text-muted hover:bg-paper-deep hover:text-ink"
          onClick={() => onRemove(card.id)}
          aria-label={`Remove ${card.target}`}
        >
          <Trash2 className="size-4" />
        </button>
      </div>
    </li>
  );
}

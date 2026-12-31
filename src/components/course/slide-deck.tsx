import { useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { t } from "@/lib/i18n";

/** A focused, one-screen-at-a-time learning sequence. */
export function SlideDeck({ title, slides, storageKey, onBack }: { title: string; slides: ReactNode[]; storageKey?: string; onBack?: () => void }) {
  const [index, setIndex] = useState(0);
  const [restoredKey, setRestoredKey] = useState<string | undefined>();
  useEffect(() => {
    if (!storageKey) return;
    let savedIndex = 0;
    try {
      const saved = Number(window.localStorage.getItem(`neoamuz-slide:${storageKey}`));
      if (Number.isInteger(saved) && saved >= 0) savedIndex = Math.min(saved, Math.max(0, slides.length - 1));
    } catch { /* Storage can be unavailable in private browsing. */ }
    setIndex(savedIndex);
    setRestoredKey(storageKey);
  }, [storageKey, slides.length]);
  useEffect(() => {
    if (!storageKey || restoredKey !== storageKey) return;
    try { window.localStorage.setItem(`neoamuz-slide:${storageKey}`, String(index)); }
    catch { /* Slide navigation still works without persistent storage. */ }
  }, [index, restoredKey, storageKey]);
  const total = slides.length;
  const last = index === total - 1;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [index]);
  return (
    <section aria-label={title} className="rounded-3xl bg-[#fbf8f0] p-3 sm:p-5">
      <div className="mb-4 flex items-center gap-3">
        <div
          role="progressbar"
          aria-label={t("Slide progress")}
          aria-valuemin={0}
          aria-valuemax={total}
          aria-valuenow={index + 1}
          className="h-3 flex-1 overflow-hidden rounded-full bg-[#e8e1d5]"
        >
          <div className="h-full rounded-full bg-[#ed6a1a] transition-[width]" style={{ width: `${((index + 1) / total) * 100}%` }} />
        </div>
        <span className="shrink-0 text-xs font-semibold tabular-nums text-muted">{index + 1}/{total}</span>
      </div>
      <div key={index} className="slide-in min-h-40">
        {slides[index]}
      </div>
      {!last ? (
        <div className="mt-5 flex gap-2">
          <Button type="button" variant="secondary" className="flex-1" disabled={index === 0 && !onBack} onClick={() => index > 0 ? setIndex((n) => Math.max(0, n - 1)) : onBack?.()}>
            <ArrowLeft className="size-4 rtl:rotate-180" />
            {t("Back")}
          </Button>
          <Button type="button" variant="success" className="flex-1 rounded-2xl" onClick={() => setIndex((n) => Math.min(total - 1, n + 1))}>
            {t("Continue")}
            <ArrowRight className="size-4 rtl:rotate-180" />
          </Button>
        </div>
      ) : null}
    </section>
  );
}

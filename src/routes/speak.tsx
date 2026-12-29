import { usePath } from "@/lib/learning";
import { t } from "@/lib/i18n";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ListenButton } from "@/components/listen";
import { Button } from "@/components/ui/button";
import { speak, stopSpeaking } from "@/lib/speech";

export const Route = createFileRoute("/speak")({ component: SpeakPage });

function SpeakPage() {
  const [sentence, setSentence] = useState("");
  const { path, target } = usePath();
  return (
    <div>
      <Link to="/" className="text-sm font-semibold text-accent">← {t("Home")}</Link>
      <h1 className="mt-2 text-3xl">{t("Speak a sentence")}</h1>
      <textarea
        value={sentence}
        onChange={(e) => setSentence(e.target.value)}
        rows={4}
        lang={target.code}
        dir={target.dir}
        placeholder={path?.samples?.sentence ?? ""}
        className="mt-4 w-full rounded-xl border border-line bg-card px-4 py-3 text-base shadow-card placeholder:text-muted focus-visible:outline-2 focus-visible:outline-accent"
      />
      <div className="mt-3 flex flex-wrap gap-2">
        <Button onClick={() => speak(sentence)} disabled={!sentence.trim()}>{t("Play pronunciation")}</Button>
        <Button variant="secondary" onClick={() => stopSpeaking()}>{t("Stop")}</Button>
        <ListenButton
          text={sentence}
          label={t("Listen")}
          className={!sentence.trim() ? "pointer-events-none opacity-50" : undefined}
        />
      </div>
    </div>
  );
}

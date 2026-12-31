import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Credits } from "@/brand/credits";
import { BrandLockup } from "@/brand/lockup";
import { Button } from "@/components/ui/button";
import { FIELD, SelectField } from "@/components/ui/field";
import { catalog, findPath, isPathAvailable } from "@/core/content";
import { sourceOptions, targetOptions } from "@/core/content/selector";
import { language, languages, type Language } from "@/core/languages/registry";
import { CEFR, type Proficiency } from "@/core/levels";
import { t } from "@/lib/i18n";
import { useHydrated, useProgress } from "@/lib/progress";
import { speak } from "@/lib/speech";
import { engineCanInstallVoice, engineInstallVoice, voiceAvailable } from "@/lib/speech-engine";

export const Route = createFileRoute("/setup")({ component: SetupRoute });

function SetupRoute() {
  const hydrated = useHydrated();
  return hydrated ? <Setup /> : null;
}

function Setup() {
  const navigate = useNavigate();
  const state = useProgress.getState();
  const active = catalog.paths.get(state.activePathId) ?? catalog.paths.get("en-fr")!;
  const setPath = useProgress((s) => s.setPath);
  const profile = useProgress((s) => s.profile);
  const setProfile = useProgress((s) => s.setProfile);
  const [source, setSource] = useState<string>(active.source);
  const [target, setTarget] = useState<string>(active.target);
  const [voice, setVoice] = useState<boolean | null>(null);
  const path = findPath(catalog, source, target);
  const ready = Boolean(path && isPathAvailable(catalog, path.id));
  const sourceLevel = profile.proficiency[source] ?? path?.sourceProficiency ?? "B1";
  const targetLevel = profile.proficiency[target] ?? path?.targetProficiency ?? "A1";

  useEffect(() => {
    let live = true;
    void voiceAvailable(language(target).ttsLang).then((v) => live && setVoice(v));
    return () => {
      live = false;
    };
  }, [target]);

  const label = (l: Language & { usable: boolean }) =>
    `${l.englishName}${l.nativeName === l.englishName ? "" : ` · ${l.nativeName}`}${l.usable ? "" : ` (${t("coming soon")})`}`;
  const level = (code: string, value: Proficiency, options: readonly string[]) => (
    <select className={FIELD} value={value} onChange={(e) => setProfile({ proficiency: { ...profile.proficiency, [code]: e.target.value as Proficiency } })}>
      {options.map((o) => <option key={o} value={o}>{o === "native" ? t("Native") : o}</option>)}
    </select>
  );

  return (
    <div>
      <h1 className="text-3xl">{t("Your learning path")}</h1>
      <div className="mt-4 grid gap-4">
        <SelectField label={t("I learn from (explanations)")} value={source} onChange={(e) => {
          const next = e.target.value;
          setSource(next);
          if (next === target) setTarget(languages.codes().find((c) => c !== next)!);
        }}>
          {sourceOptions(catalog).map((l) => <option key={l.code} value={l.code}>{label(l)}</option>)}
        </SelectField>
        <SelectField label={t("I want to learn")} value={target} onChange={(e) => setTarget(e.target.value)}>
          {targetOptions(catalog, source).map((l) => <option key={l.code} value={l.code}>{label(l)}</option>)}
        </SelectField>
        <div className="grid grid-cols-2 gap-3">
          <label className="block text-sm font-semibold text-muted">
            {t("My {language} level", { language: language(source).englishName })}
            {level(source, sourceLevel, [...CEFR, "native"])}
          </label>
          <label className="block text-sm font-semibold text-muted">
            {t("My {language} level", { language: language(target).englishName })}
            {level(target, targetLevel, CEFR)}
          </label>
        </div>
        <label className="block text-sm font-semibold text-muted">
          {t("Speech speed")} · {profile.speechRate.toFixed(2)}×
          <input type="range" min={0.5} max={1.3} step={0.05} value={profile.speechRate} onChange={(e) => setProfile({ speechRate: Number(e.target.value) })} className="mt-2 w-full accent-[#2874a8]" />
        </label>
        {path?.samples ? (
          <Button variant="secondary" onClick={() => speak(path.samples!.sentence, target)}>{t("Play a sample")}</Button>
        ) : null}
        {voice === false ? (
          <div className="rounded-2xl border border-[#f1c8c3] bg-danger-soft p-4 text-sm text-danger">
            <p>{t("No {language} voice was found on this device.", { language: language(target).englishName })}</p>
            <p className="mt-1">{t("You can install or download this voice in your device's text-to-speech settings. Lessons remain available with text.")}</p>
            {engineCanInstallVoice() ? (
              <div className="mt-3 flex flex-wrap gap-2">
                <Button variant="secondary" onClick={() => void engineInstallVoice()}>{t("Install {language} voice", { language: language(target).englishName })}</Button>
                <Button variant="secondary" onClick={() => void voiceAvailable(language(target).ttsLang).then(setVoice)}>{t("Check again")}</Button>
              </div>
            ) : null}
          </div>
        ) : null}
        {!ready ? <p className="rounded-xl bg-accent-soft p-3 text-sm text-accent">{t("This path is not available yet. Your current path and progress stay as they are.")}</p> : null}
        <Button
          size="lg"
          disabled={!ready}
          onClick={() => {
            setPath(path!.id);
            void navigate({ to: "/" });
          }}
        >
          {t("Start learning")}
        </Button>
        <Link to="/studio" className="text-center text-sm font-semibold text-muted">{t("Content preview")}</Link>
        <footer className="mt-4 grid gap-3 border-t border-line pt-4">
          <BrandLockup />
          <details>
            <summary className="cursor-pointer text-sm font-semibold text-muted">{t("Sources and licences")}</summary>
            <Credits className="mt-2" />
          </details>
        </footer>
      </div>
    </div>
  );
}

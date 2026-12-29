import { Volume2 } from "lucide-react";
import { Lang } from "@/components/engine/text";
import { catalog, type LearningPath } from "@/core/content";
import type { Block } from "@/core/content/schema";
import { language } from "@/core/languages/registry";
import { t } from "@/lib/i18n";
import { speak } from "@/lib/speech";

const CARD = "rounded-2xl bg-card p-4 shadow-card";

function Spoken({ text, code, translation, source }: { text: string; code: string; translation?: string; source: string }) {
  return (
    <button type="button" onClick={() => speak(text, code)} className="flex w-full items-start gap-3 rounded-xl bg-paper px-3 py-2 text-start">
      <Volume2 className="mt-1 size-5 shrink-0 text-accent" />
      <span className="min-w-0 flex-1">
        <Lang code={code} className="text-lg font-semibold">{text}</Lang>
        {translation ? <Lang code={source} className="text-base text-muted">{translation}</Lang> : null}
      </span>
    </button>
  );
}

/** How one language expresses a concept: structures, examples, usage and exceptions. */
function RealizationBlock({ block, path }: { block: Extract<Block, { type: "realization" }>; path: LearningPath }) {
  const code = block.language === "source" ? path.source : path.target;
  const known = catalog.languages.get(code);
  const list = [...(known?.realizations.values() ?? [])].filter((r) => r.concept === block.concept && (!block.realization || r.id === block.realization));
  const say = (value: Partial<Record<string, string>> | undefined) => value?.[path.source] ?? "";
  return (
    <>
      {list.map((r) => (
        <div key={r.id} className={CARD}>
          <p className="text-sm font-semibold text-accent">{t("In {language}", { language: language(code).englishName })}</p>
          {r.structures.map((id) => {
            const s = known?.structures.get(id);
            return s ? (
              <div key={id} className="mt-2">
                <Lang code={path.source} className="text-lg font-semibold">{say(s.name)}</Lang>
                {s.form ? <Lang code={code} className="text-base text-accent">{s.form}</Lang> : null}
                {say(s.note) ? <Lang code={path.source} className="text-base text-muted">{say(s.note)}</Lang> : null}
              </div>
            ) : null;
          })}
          <div className="mt-3 grid gap-2">
            {r.examples.map((e) => (
              <Spoken key={e.id} text={e.text} code={code} source={path.source} translation={code === path.source ? undefined : e.translations[path.source]} />
            ))}
          </div>
          {r.usage.map((u, i) => (
            <div key={i} className="mt-3">
              <Lang code={path.source} className="font-semibold">{say(u.context)}</Lang>
              <Lang code={path.source} className="text-muted">{say(u.explanation)}</Lang>
            </div>
          ))}
          {r.exceptions.length ? (
            <div className="mt-3 rounded-xl bg-accent-soft p-3">
              <p className="text-sm font-semibold text-accent">{t("Exceptions")}</p>
              {r.exceptions.map((x, i) => <Lang key={i} code={path.source}>{say(x)}</Lang>)}
            </div>
          ) : null}
        </div>
      ))}
    </>
  );
}

export function BlockView({ block, path }: { block: Block; path: LearningPath }) {
  switch (block.type) {
    case "text":
      return <Lang code={path.source} className={`${CARD} text-lg leading-8`}>{block.text}</Lang>;
    case "realization":
      return <RealizationBlock block={block} path={path} />;
    case "comparison":
      return (
        <div className="grid gap-3">
          {block.rows.map((row, i) => (
            <div key={i} className={CARD}>
              <Lang code={path.source} className="font-semibold">{row.aspect}</Lang>
              <dl className="mt-2 grid grid-cols-2 gap-2">
                {([[path.source, row.source], [path.target, row.target]] as const).map(([code, value]) => (
                  <div key={code} className="min-w-0 rounded-xl bg-paper p-3">
                    <dt className="text-sm font-semibold text-accent">{language(code).englishName}</dt>
                    <dd className="mt-1 break-words">
                      <span dir="auto" className="block text-start">{value}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      );
    case "mistake":
      return (
        <div className={CARD}>
          <Lang code={path.target} className="rounded-lg bg-danger-soft px-3 py-2 text-danger">✕ {block.wrong}</Lang>
          <Lang code={path.target} className="mt-2 rounded-lg bg-ok-soft px-3 py-2 text-ok">✓ {block.right}</Lang>
          <Lang code={path.source} className="mt-2 text-muted">{block.explanation}</Lang>
        </div>
      );
    case "examples":
      return (
        <div className={`${CARD} grid gap-2`}>
          {block.items.map((item, i) => <Spoken key={i} text={item.target} code={path.target} source={path.source} translation={item.source} />)}
        </div>
      );
  }
}

import { Volume2 } from "lucide-react";
import { Cell, Rich } from "@/components/rich";
import { config } from "@/config/language-pair";
import type { PathTopic } from "@/data/course/path";
import { t } from "@/lib/i18n";
import { speak } from "@/lib/speech";

function Note({ title, text }: { title: string; text: string }) {
  return (
    <div className="mt-3 rounded-2xl bg-accent-soft p-4 text-base leading-7">
      <p className="font-bold text-accent">{title}</p>
      <p className="mt-1">
        <Rich text={text} />
      </p>
    </div>
  );
}

/** The whole explanation of one grammar topic. */
export function Topic({ topic }: { topic: PathTopic }) {
  return (
    <section className="mt-8">
      <h2 lang={config.target.code} className="text-2xl">{topic.title}</h2>
      <div className="mt-3 overflow-x-auto rounded-2xl bg-card shadow-card">
        <table className="w-full text-left text-base">
          <thead className="bg-accent-soft text-accent">
            <tr>
              {topic.head.map((h, i) => (
                <th key={i} className="px-3 py-2 font-semibold">
                  <Rich text={h} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {topic.rows.map((row, r) => (
              <tr key={r} className="border-t border-line align-top">
                {row.map((cell, i) => (
                  <td key={i} className={i === 0 ? "px-3 py-3 font-semibold" : "px-3 py-3"}>
                    <Cell text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Note title={t("Compare with {base}", { base: config.base.name })} text={topic.compare} />
      <ul className="mt-3 grid gap-2">
        {topic.sentences.map((s) => (
          <li key={s.target}>
            <button type="button" onClick={() => speak(s.target)} className="flex w-full items-center gap-3 rounded-xl bg-card px-4 py-3 text-left shadow-card">
              <Volume2 className="size-5 shrink-0 text-accent" />
              <span>
                <span lang={config.target.code} className="block text-lg font-semibold">{s.target}</span>
                <span className="block text-base text-muted">{s.base}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <Note title={t("Watch the difference")} text={topic.note} />
    </section>
  );
}

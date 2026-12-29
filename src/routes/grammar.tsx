import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { grammarTables } from "@/data/grammar";
import { grammarNotes } from "@/data/verbs";
import { speak } from "@/lib/speech";

export const Route = createFileRoute("/grammar")({ component: GrammarPage });

function GrammarPage() {
  const [query, setQuery] = useState("");
  const needle = query.trim().toLowerCase();
  const tables = useMemo(() => {
    if (!needle) return grammarTables;
    return grammarTables
      .map((table) => ({
        ...table,
        rows: table.rows.filter((row) => `${table.title} ${row.target} ${row.base} ${row.note ?? ""}`.toLowerCase().includes(needle)),
      }))
      .filter((table) => table.rows.length > 0);
  }, [needle]);

  return (
    <div>
      <p className="text-sm font-medium text-accent">Reference</p>
      <h1 className="mt-2 text-4xl text-ink">Grammar, kept short</h1>
      <p className="mt-3 max-w-xl text-muted">
        The tables you need before the finer points. Tap a French line to hear it.
      </p>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search a word or a table"
        className="mt-5 h-12 w-full rounded-md border border-line bg-card px-4 text-base placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        suppressHydrationWarning
      />

      <div className="mt-6 grid gap-6">
        {tables.map((table) => (
          <section key={table.id} className="rounded-xl border border-line bg-card p-5">
            <h2 className="text-2xl">{table.title}</h2>
            <p className="mt-2 text-sm text-muted">{table.intro}</p>
            <ul className="mt-4 divide-y divide-line">
              {table.rows.map((row) => (
                <li key={`${table.id}-${row.target}`}>
                  <button
                    type="button"
                    className="flex w-full flex-col gap-1 py-3 text-left hover:text-accent"
                    onClick={() => speak(row.target)}
                  >
                    <span className="font-medium">{row.target}</span>
                    <span className="text-sm text-muted">
                      {row.base}
                      {row.pron ? ` · ${row.pron}` : ""}
                    </span>
                    {row.note ? <span className="text-sm text-muted">{row.note}</span> : null}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {needle ? null : (
        <section className="mt-6 rounded-xl border border-line bg-card p-5">
          <h2 className="text-2xl">Notes from the verb lessons</h2>
          <ul className="mt-3 grid gap-3 text-sm leading-6 text-muted">
            {grammarNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

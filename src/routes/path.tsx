import { EngineRoadmap } from "@/components/engine/roadmap";
import { Unavailable } from "@/components/engine/unavailable";
import { usePath } from "@/lib/learning";
import { createFileRoute, Link } from "@tanstack/react-router";
import { BookA, BookOpen, Check, MessagesSquare, Newspaper, PenLine, Trophy } from "lucide-react";
import { useEffect, useRef } from "react";
import { config } from "@/legacy";
import { nodes, units } from "@/data/course/path";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/cn";
import { useHydrated, useLearner } from "@/lib/progress";

export const Route = createFileRoute("/path")({ component: RoadmapRoute });

function RoadmapRoute() {
  const hydrated = useHydrated();
  const { path, legacy } = usePath();
  if (!hydrated) return null;
  if (legacy) return <PathPage />;
  return path ? <EngineRoadmap path={path} /> : <Unavailable />;
}

const ICONS = { words: BookA, practice: PenLine, talk: MessagesSquare, read: Newspaper, check: Trophy };
const SHIFT = [0, 44, 72, 44, 0, -44, -72, -44];
const COLORS = ["#2450d8", "#5b32bd", "#08637a", "#1763c4", "#8f3aa8"];

function PathPage() {
  const hydrated = useHydrated();
  const done = useLearner((s) => s.pathDone);
  const current = nodes.findIndex((n) => done[n.id] === undefined);
  const here = useRef<HTMLLIElement>(null);
  useEffect(() => {
    if (hydrated && current > 2) here.current?.scrollIntoView({ block: "center" });
  }, [hydrated]);
  const finished = nodes.filter((n) => done[n.id] !== undefined).length;

  return (
    <div>
      <h1 className="text-3xl">{t("{level} roadmap", { level: "A1" })}</h1>
      <p className="mt-1 text-sm text-muted">
        {t("{done} of {total} steps done", { done: hydrated ? finished : 0, total: nodes.length })}
      </p>
      <div className="mt-2 h-4 overflow-hidden rounded-full bg-accent/15">
        <div className="bar h-full rounded-full bg-ok" style={{ width: `${hydrated ? (finished / nodes.length) * 100 : 0}%` }} />
      </div>

      {units.map((unit, u) => {
        const color = COLORS[u % COLORS.length]!;
        const own = nodes.filter((n) => n.unit === u);
        const count = hydrated ? own.filter((n) => done[n.id] !== undefined).length : 0;
        return (
          <section key={unit.title} className="mt-8">
            <Link
              to="/unit/$unit"
              params={{ unit: String(u + 1) }}
              className="reveal relative block overflow-hidden rounded-3xl border-b-[6px] border-black/20 p-5 text-white shadow-lg transition-transform active:translate-y-1 active:border-b-2"
              style={{ background: `linear-gradient(135deg, ${color}, color-mix(in srgb, ${color}, white 22%))` }}
            >
              <span aria-hidden="true" className="float absolute -right-6 -top-8 size-28 rounded-full bg-white/15" />
              <span aria-hidden="true" className="float absolute -bottom-10 right-16 size-20 rounded-full bg-white/10 [animation-delay:-2s]" />
              <p className="flex justify-between text-xs font-semibold uppercase opacity-90">
                <span>{t("Unit {n}", { n: u + 1 })}</span>
                <span>{count}/{own.length}</span>
              </p>
              <h2 lang={config.target.code} className="mt-1 text-2xl">{unit.title}</h2>
              <p className="text-sm opacity-90">{unit.base}</p>
              <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1.5 text-sm font-semibold">
                <BookOpen className="size-4" /> {t("Grammar")} →
              </span>
            </Link>
            <ol className="mt-5 grid justify-items-center gap-5">
              {nodes.map((node, i) => {
                if (node.unit !== u) return null;
                const isDone = hydrated && done[node.id] !== undefined;
                const isNext = hydrated && i === current;
                const Icon = ICONS[node.kind];
                return (
                  <li
                    key={node.id}
                    ref={isNext ? here : undefined}
                    className="flex flex-col items-center"
                    style={{ transform: `translateX(${SHIFT[i % SHIFT.length]}px)` }}
                  >
                    <div className="reveal flex flex-col items-center">
                      {isNext ? (
                        <span className="mb-3 animate-bounce rounded-xl border-2 border-line bg-card px-3 py-1 text-xs font-bold shadow-card" style={{ color }}>
                          {t("START")}
                        </span>
                      ) : null}
                      <Link to="/path/$nodeId" params={{ nodeId: node.id }} aria-label={node.title} className="group relative block">
                        {isNext ? <span aria-hidden="true" className="pulse absolute inset-0 rounded-full" style={{ background: color }} /> : null}
                        <span
                          className={cn(
                            "relative flex size-20 items-center justify-center rounded-full border-b-8 border-black/20 text-white shadow-lg",
                            "transition-[transform,border-width] duration-100 group-active:translate-y-1 group-active:border-b-2",
                          )}
                          style={{ background: isDone ? "var(--color-ok)" : color }}
                        >
                          <Icon className="size-9" />
                        </span>
                        {isDone ? (
                          <span className="pop absolute -right-1 -top-1 flex size-7 items-center justify-center rounded-full border-2 border-ok bg-card text-ok">
                            <Check className="size-4" />
                          </span>
                        ) : null}
                      </Link>
                    </div>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}

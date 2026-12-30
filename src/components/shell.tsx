import { BrandLockup } from "@/brand/lockup";
import { Credits } from "@/brand/credits";
import { usePath } from "@/lib/learning";
import { t } from "@/lib/i18n";
import { Link, useRouterState } from "@tanstack/react-router";
import { Dumbbell, House, Map, Sparkles } from "lucide-react";
import { useRef, type ReactNode } from "react";
import { useSwipe } from "@/lib/swipe";
import { useHydrated, useProgress } from "@/lib/progress";
import { cn } from "@/lib/cn";

const NAV = [
  { to: "/", label: "Home", icon: House },
  { to: "/path", label: "Roadmap", icon: Map },
  { to: "/practice", label: "Practice", icon: Dumbbell },
] as const;

/** Pages reached through the Practice tab. */
const PRACTICE = ["/lessons", "/leitner", "/phrases", "/exam", "/classic"];

/** Which of the three tabs a page belongs to; -1 for pages outside them. */
function tabOf(path: string) {
  if (path === "/") return 0;
  if (path.startsWith("/path") || path.startsWith("/unit") || path.startsWith("/course") || path.startsWith("/learn")) return 1;
  if (path.startsWith("/practice") || PRACTICE.some((p) => path === p || path.startsWith(`${p}/`) || path.startsWith(`${p}_`))) return 2;
  return -1;
}

export function Shell({ children }: { children: ReactNode }) {
  const hydrated = useHydrated();
  const { target } = usePath();
  const issue = useProgress((s) => s.migrationIssue);
  const path = useRouterState({ select: (state) => state.location.pathname });

  const swipe = useSwipe(path);
  const tab = tabOf(path);

  // The new page slides in from the side of the tab that was chosen.
  const last = useRef({ path, tab, slide: "" });
  if (last.current.path !== path) {
    const from = last.current.tab;
    const slide = tab < 0 || from < 0 || tab === from ? "" : tab > from ? "from-right" : "from-left";
    last.current = { path, tab, slide };
  }

  return (
    <div className="min-h-screen pt-[env(safe-area-inset-top)] md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="sticky top-0 hidden h-screen flex-col border-e border-line bg-card px-4 py-6 md:flex">
        <Link to="/" className="px-2">
          <BrandLockup />
          <p className="mt-1 text-sm text-muted">{t("{target}, step by step.", { target: target.englishName })}</p>
        </Link>
        <nav className="mt-8 grid gap-1" aria-label="Primary">
          {NAV.map((item, i) => {
            const Icon = item.icon;
            const active = tab === i;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "flex h-11 items-center gap-3 rounded-md px-3 text-sm font-medium transition-colors duration-[var(--motion-quick)]",
                  active ? "bg-accent-soft text-accent" : "text-ink hover:bg-paper-deep",
                )}
                aria-current={active ? "page" : undefined}
              >
                <Icon className="size-4" aria-hidden="true" />
                {t(item.label)}
              </Link>
            );
          })}
        </nav>
        <Link to="/tutor" className="mt-4 flex h-11 items-center gap-3 rounded-md bg-ai-strong px-3 text-sm font-semibold text-white">
          <Sparkles className="size-4" aria-hidden="true" />
          {t("AI Tutor")}
        </Link>
        <Credits className="mt-auto px-2 pt-8" />
      </aside>

      <div className="min-w-0">
        <main {...swipe} className="mx-auto w-full max-w-3xl px-4 py-6 pb-[calc(8rem+env(safe-area-inset-bottom))] md:px-8 md:py-10 md:pb-12">
          <div key={path} className={cn("page", last.current.slide)}>
            {["/lessons", "/leitner", "/phrases", "/classic"].includes(path) ? (
              <Link to="/practice" className="mb-3 inline-block text-sm font-semibold text-accent">← {t("Practice")}</Link>
            ) : null}
            {hydrated && issue ? (
              <div role="alert" className="mb-3 rounded-xl bg-danger-soft p-3 text-sm text-danger">
                {issue}
                <button type="button" className="ms-2 font-semibold underline" onClick={() => useProgress.setState({ migrationIssue: "" })}>{t("Dismiss")}</button>
              </div>
            ) : null}
            {children}
          </div>
        </main>
      </div>

      {path === "/tutor" ? null : (
        <Link
          to="/tutor"
          aria-label={t("AI Tutor")}
          className="fixed end-4 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-20 flex h-12 items-center gap-2 rounded-full bg-ai-strong px-4 text-sm font-semibold text-white shadow-lg md:hidden"
        >
          <Sparkles className="size-5" aria-hidden="true" />
          {t("AI Tutor")}
        </Link>
      )}

      <nav
        className="fixed inset-x-0 bottom-0 z-20 border-t border-line bg-card pb-[env(safe-area-inset-bottom)] md:hidden"
        aria-label="Primary"
      >
        <ul className="grid grid-cols-3">
          {NAV.map((item, i) => {
            const Icon = item.icon;
            const active = tab === i;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn("flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold", active ? "text-accent" : "text-muted")}
                  aria-current={active ? "page" : undefined}
                >
                  <span className={cn("flex h-7 w-14 items-center justify-center rounded-full", active && "bg-accent-soft")}>
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  {t(item.label)}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

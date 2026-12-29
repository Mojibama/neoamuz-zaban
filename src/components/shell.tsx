import { BrandLockup } from "@/brand/lockup";
import { Credits } from "@/brand/credits";
import { usePath } from "@/lib/learning";
import { t } from "@/lib/i18n";
import { Link, useRouterState } from "@tanstack/react-router";
import { Dumbbell, House, Map } from "lucide-react";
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
const PRACTICE = ["/lessons", "/leitner", "/phrases", "/exam"];

/** Which of the three tabs a page belongs to; -1 for pages outside them. */
function tabOf(path: string) {
  if (path === "/") return 0;
  if (path.startsWith("/path") || path.startsWith("/unit") || path.startsWith("/learn")) return 1;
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
        <Credits className="mt-auto px-2 pt-8" />
      </aside>

      <div className="min-w-0">
        <main {...swipe} className="mx-auto w-full max-w-3xl px-4 py-6 pb-[calc(8rem+env(safe-area-inset-bottom))] md:px-8 md:py-10 md:pb-12">
          <div key={path} className={cn("page", last.current.slide)}>
            {["/lessons", "/leitner", "/phrases"].includes(path) ? (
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

      <nav
        className="fixed inset-x-3 bottom-[calc(0.75rem+env(safe-area-inset-bottom))] z-20 rounded-3xl bg-card/95 p-1.5 shadow-[0_8px_30px_rgb(11,20,64,0.22)] backdrop-blur md:hidden"
        aria-label="Primary"
      >
        {tab >= 0 ? (
          <span
            aria-hidden="true"
            className="absolute inset-y-1.5 start-1.5 rounded-2xl bg-accent-soft transition-transform duration-300 ease-[var(--ease-smooth)]"
            style={{ width: "calc((100% - 0.75rem) / 3)", transform: `translateX(calc(var(--flip, 1) * ${tab * 100}%))` }}
          />
        ) : null}
        <ul className="relative grid grid-cols-3">
          {NAV.map((item, i) => {
            const Icon = item.icon;
            const active = tab === i;
            const middle = i === 1;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn(
                    "flex h-14 flex-col items-center justify-center gap-0.5 text-xs font-semibold transition-transform active:scale-90",
                    active ? "text-accent" : "text-muted",
                  )}
                  aria-current={active ? "page" : undefined}
                >
                  {middle ? (
                    <span
                      className={cn(
                        "-mt-8 flex size-14 items-center justify-center rounded-full border-4 border-card bg-gradient-to-br from-[#2a62ee] to-[#2447c2] text-white shadow-lg transition-transform duration-300",
                        active && "scale-110",
                      )}
                    >
                      <Icon className="size-6" aria-hidden="true" />
                    </span>
                  ) : (
                    <Icon className={cn("size-6", active && "pop")} aria-hidden="true" />
                  )}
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

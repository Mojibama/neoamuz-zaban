import { Check, Circle, CircleDot, Lock } from "lucide-react";
import { cn } from "@/lib/cn";
import { t } from "@/lib/i18n";

const STATES = {
  completed: { label: "Completed", icon: Check, style: "bg-ok-soft text-ok" },
  in_progress: { label: "In progress", icon: CircleDot, style: "bg-target-soft text-target-strong" },
  available: { label: "Available", icon: Circle, style: "bg-paper-deep text-muted" },
  locked: { label: "Locked", icon: Lock, style: "bg-paper-deep text-muted" },
} as const;

/** One look for every state, always with its name so colour is never the only sign. */
export function StateBadge({ state, className }: { state: keyof typeof STATES; className?: string }) {
  const { label, icon: Icon, style } = STATES[state];
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold", style, className)}>
      <Icon className="size-3" aria-hidden="true" />
      {t(label)}
    </span>
  );
}

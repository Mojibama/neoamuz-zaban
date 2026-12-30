import { cn } from "@/lib/cn";

export function Progress({ value, max, label, className }: { value: number; max: number; label: string; className?: string }) {
  return (
    <div role="progressbar" aria-label={label} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} className={cn("h-2 overflow-hidden rounded-full bg-paper-deep", className)}>
      <div className={cn("h-full rounded-full transition-[width] duration-500", value >= max && max > 0 ? "bg-ok" : "bg-target")} style={{ width: `${max ? (value / max) * 100 : 0}%` }} />
    </div>
  );
}
